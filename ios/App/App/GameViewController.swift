import Capacitor
import UIKit

/// Schermata del gioco: registra il plugin e prenota lo schermo esterno per il tabellone.
class GameViewController: CAPBridgeViewController {
    #if SDK_IOS27
    /// Da iOS 27 la scena esterna compare solo se la si richiede.
    private var boardRegistration: Any?
    #endif

    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(ViciniPlugin())
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        #if SDK_IOS27
        if #available(iOS 27.0, *) {
            let configuration = UISceneConfiguration(name: "Tabellone", sessionRole: .windowExternalDisplayNonInteractive)
            configuration.delegateClass = TVSceneDelegate.self
            boardRegistration = registerSceneAccessory(UISceneAccessory.externalNonInteractive(sceneConfiguration: configuration))
        }
        #endif
    }
}
