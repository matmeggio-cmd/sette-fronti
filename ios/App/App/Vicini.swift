import Capacitor
import MultipeerConnectivity
import UIKit

/// Collega iPhone e iPad vicini (Wi-Fi o Bluetooth, anche senza router) e comanda il tabellone sulla TV.
/// La parte JavaScript è in www/js/net.js.
@objc(ViciniPlugin)
public class ViciniPlugin: CAPInstancePlugin, CAPBridgedPlugin {
    public let identifier = "ViciniPlugin"
    public let jsName = "Vicini"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "host", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "browse", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "join", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "send", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "leave", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "tv", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "tvState", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "tocco", returnType: CAPPluginReturnPromise)
    ]

    /// Al massimo 15 caratteri; deve coincidere con NSBonjourServices in Info.plist.
    private static let service = "settefronti"

    private var me: MCPeerID?
    private var advertiser: MCNearbyServiceAdvertiser?
    private var browser: MCNearbyServiceBrowser?
    /// Una sessione per collegamento: chi si unisce non vede gli altri ospiti.
    private var sessions: [String: MCSession] = [:]
    private var found: [String: MCPeerID] = [:]
    private var pending: Set<String> = []

    // MARK: - Metodi chiamati da JavaScript

    /// Vibrazione leggera per dadi e colpi: la chiede www/js/agio.js. iOS la ignora se è spenta nelle impostazioni.
    @objc func tocco(_ call: CAPPluginCall) {
        let kind = call.getString("k") ?? ""
        DispatchQueue.main.async {
            switch kind {
            case "forte": UINotificationFeedbackGenerator().notificationOccurred(.warning)
            case "colpo": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
            default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
            }
            call.resolve()
        }
    }

    @objc func host(_ call: CAPPluginCall) {
        let name = call.getString("name") ?? "Partita"
        DispatchQueue.main.async {
            self.stopSearching()
            let peer = self.identity()
            let adv = MCNearbyServiceAdvertiser(peer: peer, discoveryInfo: ["n": String(name.prefix(24))], serviceType: Self.service)
            adv.delegate = self
            adv.startAdvertisingPeer()
            self.advertiser = adv
            UIApplication.shared.isIdleTimerDisabled = true
            call.resolve()
        }
    }

    @objc func browse(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.stopSearching()
            let finder = MCNearbyServiceBrowser(peer: self.identity(), serviceType: Self.service)
            finder.delegate = self
            finder.startBrowsingForPeers()
            self.browser = finder
            UIApplication.shared.isIdleTimerDisabled = true
            call.resolve()
        }
    }

    @objc func join(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        DispatchQueue.main.async {
            guard let peer = self.found[id], let finder = self.browser else {
                call.reject("La partita non è più disponibile.")
                return
            }
            let session = self.open(id)
            finder.invitePeer(peer, to: session, withContext: nil, timeout: 15)
            call.resolve()
        }
    }

    @objc func send(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        let data = Data((call.getString("m") ?? "").utf8)
        DispatchQueue.main.async {
            guard let session = self.sessions[id], !session.connectedPeers.isEmpty else {
                call.reject("Dispositivo non collegato.")
                return
            }
            do {
                try session.send(data, toPeers: session.connectedPeers, with: .reliable)
                call.resolve()
            } catch {
                call.reject("Invio non riuscito.")
            }
        }
    }

    @objc func leave(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        DispatchQueue.main.async {
            self.sessions.removeValue(forKey: id)?.disconnect()
            call.resolve()
        }
    }

    /// Smette di farsi trovare; i collegamenti già aperti restano.
    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.stopSearching()
            call.resolve()
        }
    }

    @objc func tv(_ call: CAPPluginCall) {
        let message = call.getString("m") ?? ""
        DispatchQueue.main.async {
            TVBoard.shared.send(message)
            call.resolve()
        }
    }

    @objc func tvState(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            TVBoard.shared.onChange = { [weak self] on in
                self?.notifyListeners("tv", data: ["on": on])
            }
            TVBoard.shared.report()
            call.resolve()
        }
    }

    // MARK: - Interno (sempre sul thread principale)

    private func identity() -> MCPeerID {
        if let me = me { return me }
        // Il nome del telefono resta privato: ai vicini arriva solo un codice casuale.
        let peer = MCPeerID(displayName: UUID().uuidString)
        me = peer
        return peer
    }

    private func open(_ id: String) -> MCSession {
        let session = MCSession(peer: identity(), securityIdentity: nil, encryptionPreference: .required)
        session.delegate = self
        sessions.removeValue(forKey: id)?.disconnect()
        sessions[id] = session
        pending.insert(id)
        return session
    }

    private func stopSearching() {
        advertiser?.stopAdvertisingPeer()
        advertiser = nil
        browser?.stopBrowsingForPeers()
        browser = nil
        found.removeAll()
    }
}

extension ViciniPlugin: MCNearbyServiceAdvertiserDelegate {
    public func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didReceiveInvitationFromPeer peerID: MCPeerID, withContext context: Data?, invitationHandler: @escaping (Bool, MCSession?) -> Void) {
        DispatchQueue.main.async {
            invitationHandler(true, self.open(peerID.displayName))
        }
    }

    public func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didNotStartAdvertisingPeer error: Error) {
        CAPLog.print("Vicini: annuncio non riuscito", error.localizedDescription)
    }
}

extension ViciniPlugin: MCNearbyServiceBrowserDelegate {
    public func browser(_ browser: MCNearbyServiceBrowser, foundPeer peerID: MCPeerID, withDiscoveryInfo info: [String: String]?) {
        DispatchQueue.main.async {
            let id = peerID.displayName
            self.found[id] = peerID
            self.notifyListeners("found", data: ["id": id, "name": info?["n"] ?? "Partita"])
        }
    }

    public func browser(_ browser: MCNearbyServiceBrowser, lostPeer peerID: MCPeerID) {
        DispatchQueue.main.async {
            self.found.removeValue(forKey: peerID.displayName)
            self.notifyListeners("lost", data: ["id": peerID.displayName])
        }
    }

    public func browser(_ browser: MCNearbyServiceBrowser, didNotStartBrowsingForPeers error: Error) {
        CAPLog.print("Vicini: ricerca non riuscita", error.localizedDescription)
    }
}

extension ViciniPlugin: MCSessionDelegate {
    public func session(_ session: MCSession, peer peerID: MCPeerID, didChange state: MCSessionState) {
        DispatchQueue.main.async {
            let id = peerID.displayName
            guard self.sessions[id] === session else { return }
            switch state {
            case .connected:
                self.pending.remove(id)
                self.notifyListeners("open", data: ["id": id])
            case .notConnected:
                self.sessions.removeValue(forKey: id)
                if self.pending.remove(id) == nil {
                    self.notifyListeners("close", data: ["id": id])
                }
            default:
                break
            }
        }
    }

    public func session(_ session: MCSession, didReceive data: Data, fromPeer peerID: MCPeerID) {
        guard let text = String(data: data, encoding: .utf8) else { return }
        DispatchQueue.main.async {
            guard self.sessions[peerID.displayName] === session else { return }
            self.notifyListeners("msg", data: ["id": peerID.displayName, "m": text])
        }
    }

    public func session(_ session: MCSession, didReceive stream: InputStream, withName streamName: String, fromPeer peerID: MCPeerID) {}

    public func session(_ session: MCSession, didStartReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, with progress: Progress) {}

    public func session(_ session: MCSession, didFinishReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, at localURL: URL?, withError error: Error?) {}
}
