import UIKit
import WebKit

/// Stato del tabellone: riceve dal gioco la sola vista pubblica e la passa alla pagina mostrata sulla TV.
final class TVBoard {
    static let shared = TVBoard()

    var onChange: ((Bool) -> Void)?
    private weak var page: WKWebView?

    /// La pagina è caricata: il gioco può inviare lo stato.
    func ready(_ web: WKWebView) {
        page = web
        onChange?(true)
    }

    func closed(_ web: WKWebView?) {
        guard page === web else { return }
        page = nil
        onChange?(false)
    }

    func report() {
        if page != nil { onChange?(true) }
    }

    func send(_ message: String) {
        // JSON di un testo dentro un vettore: il messaggio arriva come semplice stringa, mai come codice
        guard let page = page,
              let data = try? JSONSerialization.data(withJSONObject: [message]),
              let list = String(data: data, encoding: .utf8) else { return }
        page.evaluateJavaScript("SFtv(\(list)[0])", completionHandler: nil)
    }
}

/// Finestra sullo schermo esterno (AirPlay o cavo). Sostituisce la duplicazione, quindi le scelte del telefono non si vedono.
class TVSceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        window.rootViewController = TVViewController()
        window.isHidden = false
        self.window = window
    }

    func sceneDidDisconnect(_ scene: UIScene) {
        (window?.rootViewController as? TVViewController)?.close()
        window = nil
    }
}

final class TVViewController: UIViewController, WKScriptMessageHandler {
    private var web: WKWebView?

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(BundleFiles(), forURLScheme: BundleFiles.scheme)
        config.userContentController.add(self, name: "tv")
        let web = WKWebView(frame: view.bounds, configuration: config)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.isOpaque = false
        web.backgroundColor = .black
        view.addSubview(web)
        self.web = web
        if let url = URL(string: "\(BundleFiles.scheme)://tabellone/index.html?tv") {
            web.load(URLRequest(url: url))
        }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if let web = web { TVBoard.shared.ready(web) }
    }

    func close() {
        TVBoard.shared.closed(web)
        web?.configuration.userContentController.removeScriptMessageHandler(forName: "tv")
        web = nil
    }
}

/// Serve alla pagina i file del gioco inclusi nell'app: i moduli JavaScript non si caricano da file://
final class BundleFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "settefronti"
    private static let types = ["html": "text/html", "js": "text/javascript", "css": "text/css", "woff2": "font/woff2"]

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url,
              let root = Bundle.main.url(forResource: "public", withExtension: nil)?.standardizedFileURL else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else {
            urlSchemeTask.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let headers = [
            "Content-Type": Self.types[file.pathExtension] ?? "application/octet-stream",
            "Content-Length": String(data.count)
        ]
        guard let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers) else {
            urlSchemeTask.didFailWithError(URLError(.badServerResponse))
            return
        }
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}
}
