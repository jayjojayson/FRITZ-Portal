<p align="center">
  <img src="fritz-portal/icon.png" alt="FRITZ!Portal Logo" width="140"/>
</p>
<p align="center">
  <strong>Das moderne Fritz!Box Dashboard als Home Assistant App</strong><br/>
  Echtzeit-Übersicht, Netzwerktopologie, HA-Sensoren und mehr – alles in einer eleganten Oberfläche. Ändere bequem Gerätenamen, vergebe neue IP Adressen oder blockiere unerwünschte Hosts direkt aus der App heraus. Vollständig integriert in die Home Assistant Benutzeroberfläche dank Ingress.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Home%20Assistant-App-41BDF5?logo=home-assistant&logoColor=white" alt="HA App"/>
  <img src="https://img.shields.io/badge/Version-1.5.5-blue" alt="Version"/>
  <img src="https://img.shields.io/badge/Architektur-amd64%20%7C%20aarch64%20%7C%20armv7-green" alt="Arch"/>
  <img src="https://img.shields.io/badge/Lizenz-MIT-lightgrey" alt="Lizenz"/>  
  <img src="https://img.shields.io/badge/Downloads-55.0K-blue" alt="Downloads"/> 
  <a href="README_eng.md"><img src="https://img.shields.io/badge/README-Eng-lightblue" alt="English"/></a>
</p>
<p align="center">
Wenn euch die App gefällt, würde ich mich über eine Sternebewertung ⭐ freuen. 🤗  
</p>

<div align="center">
  
[![Buy Me a Coffee](https://img.shields.io/badge/Ko--fi-Buy%20Me%20a%20Coffee-darkgreen?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/jayjojayson)
[![Support](https://img.shields.io/badge/%20-Support%20Me-darkgreen?style=flat&logo=paypal&logoColor=white)](https://www.paypal.me/quadFlyerFW)
</div>

<p align="center">
  <img src="fritz-portal/docs/images/screenshot-fritzportal-lite.png" alt="FRITZ!Portal Dashboard (hell) mit Anrufen und SmartHome" width="800"/>  
  <img src="fritz-portal/docs/images/screenshot-fritzportal-dark.png" alt="FRITZ!Portal Dashboard (dunkel) mit Anrufen und SmartHome" width="800"/> 
  <img src="fritz-portal/docs/images/fritzportal-devices.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-device.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-mesh.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-telefon.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-traffic.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-card-dark.png" alt="FRITZ!Portal Dashboard-Card" width="800"/>
</p>

---

## ✨ Features

| Bereich | Was ist enthalten |
|---|---|
| **Dashboard** | 6 Live-Tiles (Modell, CPU, RAM, Temp, Hosts, IP-Pool) mit Sparklines; `TRAFFIC.LIVE`-Chart und sortierbare `HOSTS.ACTIVE`-Liste (nach Aktivität / IP / Name) |
| **Geräteliste** | Alle verbundenen Hosts mit Status, IP, MAC, Verbindungstyp, Sortierung, Suche, Internet-Sperre + **Lösch-Funktion für Offline-Geräte** |
| **Geräte-Detail** | Name umbenennen (mit Umlaut-Sanitizer), DHCP-IP fest reservieren, Internet sperren/freigeben, Gerät aus FRITZ!Box-Liste entfernen |
| **Netzwerk** | LAN, WAN, WLAN, DHCP – Details auf einen Blick; **Mesh-Topologie-Visualisierung** mit Mesh- und radialer Netzwerk-Ansicht; **WLAN ein/aus pro SSID** (z. B. Gastzugang); WLAN-Passwort direkt änderbar |
| **Traffic** | Zwei Unterseiten: **Traffic** – Download/Upload-Chart live (30 s Takt, 30 min Verlauf) + Online-Zähler für Heute, Gestern, Woche, Monat, Vormonat; **Online-Monitor** – Auslastung wie in der FRITZ!Box, aufgeteilt nach Heimnetz/IPTV/Gastnetz und Priorisierungsklassen (10/30/60 min) |
| **Telefonie** | Anrufliste (Von/An/Gerät getrennt, Typ-Filter) und DECT-Handsets – **saubere Trennung zu SmartHome** (DECT-Aktoren wie FRITZ!DECT 200/301 landen nur noch in SmartHome) |
| **SmartHome** | Alle Smart-Home-Geräte inkl. **Zigbee** (ab FRITZ!OS 8.20 über die neue Smart-Home-REST-API, sonst AHA) mit Temperatur, Soll-Temperatur, Luftfeuchte, Schaltzustand, Leistung, Energie, Akku und Firmware |
| **System** | Fritz!Box Modell, Firmware, Uptime, Seriennummer, Neustart-Funktion; HA-Sensoren-Konfiguration, Debug-Logging, „Sitzung dauerhaft halten", „Traffic-Verlauf serverseitig sammeln" |
| **Dashboard-Card** | Eigene Lovelace-Karte `custom:fritz-portal-card` im Portal-Look (System, Internet, Traffic mit Verlauf, aktive Geräte mit Suche/Filter, Mesh, WLAN-Schalter, Anrufe) – wird automatisch installiert |
| **HA-Sensoren** | CPU, RAM, Temp, Geräte, freie IPs, Download, Upload, Traffic-Counter – automatisch als Sensoren in Home Assistant (mit `state_class` → in Statistik-Diagrammen nutzbar) |
| **WLAN-Schalter in HA** | Jede WLAN/SSID (inkl. Gastzugang) wird als **steuerbarer Schalter** (`switch.fritzportal_wlan_…`, via MQTT) bzw. Nur-Anzeige-Sensor (REST) in HA registriert – WLAN direkt vom HA-Dashboard ein-/ausschalten |
| **MQTT Discovery** | Standard-Übertragungsweg: Alle Sensoren werden via MQTT als gruppiertes „FRITZ!Portal"-Gerät in HA registriert |
| **REST-API Fallback** | Optional aktivierbar für Nutzer ohne MQTT-Broker – Sensoren erscheinen dann als einzelne Entitäten |
| **Sprache** | **Deutsch / Englisch / Italienisch** – umschaltbar über die Sprach-Pille im Header (DE → EN → IT), Auswahl bleibt erhalten; beim ersten Aufruf wird die Browsersprache übernommen |
| **Design & Dark / Light Mode** | Reaktives Theme (TERMINAL.OS Slate · Blue) ohne Reload; per Knopf **„▣ PORTAL" / „⌂ HA"** im Header auch im **Home-Assistant-Design** – dann mit Schrift, Farben und Hell/Dunkel des aktiven HA-Themes (ab v1.5.4) |
| **Ingress** | Vollständige Integration in die Home Assistant Oberfläche, kein Port-Forwarding nötig |

---

## 🚀 Installation in Home Assistant

### 1. Repository hinzufügen

1. In HA: **Einstellungen → Apps → App Store**
2. Rechts oben auf **⋮ → Benutzerdefinierte Repositories** klicken
3. URL eintragen:
   ```
   https://github.com/jayjojayson/FRITZ-Portal
   ```
4. **Hinzufügen** klicken → Seite neu laden

### 2. App installieren

1. **FRITZ!Portal** im Store suchen und öffnen
2. **Installieren** klicken (Build dauert einige Minuten)
3. Wechsel zu **Konfiguration** und Zugangsdaten eintragen:

| Option | Beschreibung | Standard |
|---|---|---|
| `fritzbox_host` | Hostname oder IP der Fritz!Box | `fritz.box` |
| `fritzbox_user` | Fritz!Box-Benutzername | – |
| `fritzbox_password` | Fritz!Box-Passwort | – |
| `ha_push` | Daten an Home Assistant senden: Sensoren, Schalter und Events. **Aus = keinerlei Übertragung an HA, auch nicht per MQTT**, und keine Hintergrundabfragen der FRITZ!Box dafür – für alle, die nur das Panel nutzen (ab v1.5.5) | `true` |
| `ha_sensors` | REST-API Fallback aktivieren (nur ohne MQTT-Broker nötig). Betrifft nur diesen Übertragungsweg – die Übertragung per MQTT schaltet `ha_push` ab | `false` |
| `ha_sensors_interval` | Intervall Systemsensoren (Sek.) | `60` |
| `ha_sensors_traffic_interval` | Intervall Traffic-Sensoren (Sek.) | `300` |
| `ha_phone_sensors` | Telefonie-Sensoren aktivieren: letzter Anruf sowie letzter eingehender, verpasster, ausgehender und abgewiesener Anruf (mit Nummer & Name, je auch als eigene Name-/Nummer-/Zeit-Sensoren) als HA-Sensoren – nur sinnvoll, wenn Telefonie über die FRITZ!Box läuft | `false` |
| `keep_session_alive` | FRITZ!Box-Session permanent offen halten – nötig für kontinuierliche HA-Sensor-Updates auch wenn das Portal nicht aktiv geöffnet ist. **Erhöht die FRITZ!Box-Last und kann mit der HA-eigenen Fritz!SmartHome-Integration konkurrieren** – nur einschalten wenn die Sensoren wirklich rund um die Uhr aktualisiert werden müssen. **Auch Voraussetzung, um WLAN aus HA zu schalten, wenn das Portal nicht geöffnet ist.** | `false` |
| `traffic_history_server` | Den Download-/Upload-Verlauf (letzte 30 min) serverseitig durchgehend sammeln, damit das Dashboard-Chart beim Zurückkehren sofort lückenlos gefüllt ist – unabhängig davon ob das Portal offen war. Kostet etwas mehr FRITZ!Box-Last. Ohne diese Option wird der Verlauf nur im Browser (localStorage) gespeichert. | `false` |
| `static_ip_scan` | Tempo, mit dem im Hintergrund je Gerät geprüft wird, ob die IPv4 fest zugewiesen ist: `fast` (in wenigen Minuten vollständig, kurz hohe Last), `gentle` (wenige Geräte alle 5 min, dauert bei vielen Geräten Stunden, kaum Last) oder `auto` (schnell, solange die Box zügig antwortet) – ab v1.5.5 | `auto` |
| `debug_logging` | Alle API-Anfragen (TR-064, data.lua) im Protokoll ausgeben – hilfreich zur Fehlerdiagnose, ansonsten ausgeschaltet lassen | `false` |
| `dashboard_card` | Dashboard-Card beim Start nach `/config/www/fritz-portal/` kopieren und als Lovelace-Ressource registrieren | `true` |

4. **Speichern → Starten**
5. Über die **Seitenleiste** von Home Assistant öffnen (bzw. „Benutzeroberfläche öffnen" in der App). Der direkte Aufruf über `http://<ha-ip>:3003` ist seit v1.5.2 bewusst nicht mehr möglich: Dieser Weg lief ohne Anmeldung und wäre ein Risiko für die FRITZ!Box (siehe Changelog).

> **Hinweis:** Die App meldet sich beim Start automatisch mit den konfigurierten Zugangsdaten an der Fritz!Box an – kein manuelles Login nötig.

> **Fritz!Box Berechtigungen:** Der verwendete Fritz!Box-Benutzer braucht folgende Berechtigungen, sonst funktionieren einzelne Bereiche der App nicht. Einstellbar in der **FRITZ!Box-Oberfläche → System → FRITZ!Box-Benutzer → [Benutzer bearbeiten]**:
>
> | Berechtigung | Wird benötigt für |
> |---|---|
> | **FRITZ!Box-Einstellungen** | Modell/Firmware, CPU/RAM/Temperatur, Neustart, WLAN-Konfiguration (inkl. Gastzugang ein/aus), DHCP-Reservierungen, Geräteliste löschen, Internet-Sperre |
> | **Sprachnachrichten, Faxnachrichten, FRITZ!App Fon und Anrufliste** | Anrufliste auf der Telefonie-Seite |
> | **Smart Home** | SmartHome-Geräte (Steckdosen, Thermostate, Sensoren, Rolladen) |
> | **VPN** | optional, nur falls die Box per VPN erreichbar ist |
>
> Zusätzlich muss unter **Heimnetz → Netzwerk → Netzwerkeinstellungen** die Option **„Zugriff für Anwendungen zulassen"** aktiviert sein – sonst werden TR-064-Anfragen mit `401 Invalid Action` abgelehnt.

> **MQTT Discovery:** FRITZ!Portal sendet Sensordaten **immer automatisch via MQTT** an Home Assistant. Alle Sensoren werden dabei als ein gemeinsames **„FRITZ!Portal"**-Gerät in der HA-Geräteübersicht registriert und lassen sich dort individuell benennen, kategorisieren und auf Dashboards verwenden.
>
> **Kein MQTT-Broker vorhanden?** Den **REST-API Fallback** in der App-Konfiguration (`ha_sensors: true`) oder direkt in der FRITZ!Portal-GUI aktivieren. Die Sensoren erscheinen dann als einzelne Entitäten unter *Einstellungen → Entitäten*. Um doppelte Entitäten zu vermeiden, sollte immer nur eine Methode aktiv sein.
>
> **Deinstallieren:** Vorher im Panel unter **System → „Aus Home Assistant entfernen"** klicken (ab v1.5.5). Die MQTT-Einträge liegen als *retained* Nachrichten auf dem Broker – ohne diesen Schritt legt Home Assistant das Gerät „FRITZ!Portal" nach jedem Neustart wieder an. Der Knopf löscht alle Geräte, Sensoren und Schalter von FRITZ!Portal (MQTT und REST) und schaltet die Übertragung aus.
>
---

## 📊 Dashboard-Features in Home Assistant nutzen

Das FRITZ!Portal-Dashboard zeigt **6 Live-Tiles** (Modell, CPU, RAM, Temperatur, Hosts, IP-Pool) mit
**Sparklines** (kleine 60-Punkte-Verlaufskurven direkt in der Kachel), darunter das `TRAFFIC.LIVE`-Chart
und die sortierbare `HOSTS.ACTIVE`-Liste (umschaltbar **nach Aktivität / IP / Name** über den `↑↓`-Button
oben rechts im Panel). Diese reichhaltige Ansicht lebt im Portal selbst – über **Ingress** ist sie ohne
Port-Freigabe direkt in der HA-Oberfläche eingebettet.

### FRITZ!Portal Dashboard-Card (ab v1.4.7)

FRITZ!Portal bringt eine eigene Karte für deine HA-Dashboards mit – im gleichen Terminal-Look wie das Portal.
Sie wird beim Start des Add-ons **automatisch installiert** (Datei nach `/config/www/fritz-portal/`, Eintrag als
Lovelace-Ressource). Danach im Dashboard **„Karte hinzufügen" → „FRITZ!Portal"** wählen oder per YAML:

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-dark.png" alt="FRITZ!Portal Dashboard-Card – alle Bereiche auf drei Karten verteilt" width="900"/><br/>
  <sub>Alle Bereiche, auf drei Karten verteilt (Terminal-Look, dunkel) – Beispieldaten</sub>
</p>

```yaml
type: custom:fritz-portal-card
title: FRITZ!Box                 # optional
sections: [system, wan, traffic, traffic_stats, hosts, mesh, topology, wlan, phone, smarthome]   # optional, Reihenfolge fix
hosts_limit: 8                   # Geräte im eingeklappten Zustand
hosts_sort: activity             # activity | ip | name
phone_count: 5                   # Anzahl der letzten Anrufe (1–20, ab v1.4.8)
smarthome_group: group           # group (FRITZ!Box-Gruppen/Räume) | category (Gerätetyp) | none
ha_style: false                  # true = Standard-Design von Home Assistant statt Terminal-Look
topology_view: network           # Netzwerk-Grafik: network (Cluster) | mesh (Baum) – ab v1.5.1
topology_names: false            # Netzwerk-Grafik: Gerätenamen anzeigen
topology_clients: true           # Mesh-Baum: auch Endgeräte zeigen
topology_height: 0               # Netzwerk-Grafik: max. Höhe in px (0 = automatisch, bis 80 % der Bildschirmhöhe) – ab v1.5.3
topology_name_length: 16         # Netzwerk-Grafik: Zeichen je Gerätename (8–40) – ab v1.5.3
theme: auto                      # auto | dark | light
```

Alle Optionen lassen sich auch bequem im **visuellen Editor** der Karte einstellen (native HA-Bedienelemente).

| Bereich | Inhalt |
|---|---|
| `system` | CPU, RAM, Temperatur, Geräte online, freie IPs – mit Auslastungsbalken, Klick öffnet den HA-Detaildialog |
| `wan` | Internetstatus, Anschlussart, IPv4/IPv6, DSL-Sync, Online-Zeit |
| `traffic` | Download/Upload live in Mbit/s, Tagesvolumen und 30-min-Verlauf aus der HA-History |
| `traffic_stats` | Traffic-Statistik als Tabelle: Heute, Gestern, aktuelle Woche, aktueller Monat, Vormonat (empfangen/gesendet) |
| `hosts` | Aktive Geräte mit Suche, Filter (Alle/LAN/WLAN/Gast) und Sortierung (Aktivität/IP/Name); Klick auf die IP öffnet die Weboberfläche des Geräts |
| `mesh` | FRITZ!Box und Repeater mit Modell, Firmware, Verbindung und Anzahl Clients („2/3 online") |
| `topology` | Netzwerk-Grafik wie im Panel: **Netzwerk** (Cluster je Zugangspunkt) oder **Mesh** (Baum), direkt in der Karte umschaltbar |
| `wlan` | WLAN-Schalter (mit MQTT steuerbar, sonst Nur-Anzeige) |
| `phone` | Die letzten Anrufe, Anzahl über `phone_count` (benötigt `ha_phone_sensors`) |
| `smarthome` | Smart-Home-Geräte nach FRITZ!Box-Gruppen (Räumen) oder Gerätetyp sortiert, mit Schaltzustand, Temperatur, Leistung und Akku |

Bereiche ohne Daten werden automatisch ausgeblendet. Lovelace im **YAML-Modus**? Dann die Ressource selbst
eintragen: `url: /local/fritz-portal/fritz-portal-card.js`, `type: module`.

#### Beispiele

**1. Übersicht auf drei Karten** (wie im Bild oben): Statt einer langen Karte die Bereiche auf mehrere Karten
nebeneinander verteilen – z. B. in einem Dashboard mit Abschnitten oder einem `horizontal-stack`:

```yaml
type: horizontal-stack
cards:
  - type: custom:fritz-portal-card
    sections: [system, wan, traffic, traffic_stats]
  - type: custom:fritz-portal-card
    sections: [hosts, mesh, wlan, phone]
  - type: custom:fritz-portal-card
    sections: [topology, smarthome]
```

**2. Kompakte Kachel, hell oder im HA-Design:** Nur das Wichtigste, links im hellen Terminal-Look
(`theme: light`), rechts mit `ha_style: true` – dann übernimmt die Karte Schrift, Farben und Rahmen des
aktiven HA-Themes und fügt sich wie eine Standardkarte ein.

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-light.png" alt="FRITZ!Portal Dashboard-Card – hell und im Home-Assistant-Design" width="800"/>
</p>

```yaml
type: custom:fritz-portal-card
title: FRITZ!Box
sections: [system, traffic, hosts]
hosts_limit: 8
theme: light          # oder statt dessen: ha_style: true
```

**3. Netzwerk-Grafik:** Links die Ansicht **Mesh** als Baum (FRITZ!Box → Repeater → Endgeräte, LAN blau,
WLAN grün gestrichelt), rechts **Netzwerk** mit Clustern je Zugangspunkt und eingeblendeten Namen. Die Ansicht
lässt sich jederzeit über die Schaltflächen in der Karte umschalten, mit `–`/`+` zoomen; ein Klick auf ein Gerät
öffnet dessen Weboberfläche.

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-topology.png" alt="FRITZ!Portal Dashboard-Card – Netzwerk-Grafik als Mesh-Baum und als Cluster" width="800"/>
</p>

```yaml
type: custom:fritz-portal-card
sections: [topology]
topology_view: mesh   # oder network
topology_names: true  # Namen in der Netzwerk-Ansicht
```

**4. Nur Telefonie oder nur Smart Home** – z. B. für ein Wand-Tablet im Flur:

```yaml
type: custom:fritz-portal-card
title: Anrufe
sections: [phone]
phone_count: 10
```

```yaml
type: custom:fritz-portal-card
title: Smart Home
sections: [smarthome]
smarthome_group: group   # nach Räumen; category = nach Gerätetyp
```

> 💡 Ein Klick auf Werte (CPU, Traffic, Anrufe, Smart-Home-Zähler …) öffnet den HA-Detaildialog der Entität mit
> Verlauf. Die Karte zeigt die Daten, die das Add-on an HA überträgt – ist ein Bereich leer, die zugehörige
> Option im Add-on bzw. im Panel unter **System** prüfen (z. B. `ha_phone_sensors` für Anrufe).

### Sparkline-Tiles & Traffic in eigene HA-Dashboards einbinden

Die Werte hinter den Tiles stehen als HA-Sensoren zur Verfügung (`sensor.fritzportal_cpu`,
`…_ram`, `…_temperature`, `…_online_devices`, `…_free_ips`, `…_download_speed`, `…_upload_speed`).
Da sie seit v1.4.4 eine `state_class` tragen, lassen sie sich direkt in **Statistik-Diagramme** und in die
**Mini-Graph-/Sparkline-Karten** von HA ziehen. Beispiel für eine Verlaufskachel wie im Portal:

```yaml
# benötigt die HACS-Karte "mini-graph-card"
type: custom:mini-graph-card
name: CPU
entities:
  - sensor.fritzportal_cpu
hours_to_show: 0.5      # 30 min, wie die Portal-Sparkline
points_per_hour: 120
line_width: 2
```

### IP-Liste der aktiven Geräte aufs HA-Dashboard holen

Die volle `HOSTS.ACTIVE`-Liste (Hostname · IP · LAN/WLAN, sortierbar) ist eine Portal-interne Ansicht.
Zwei Wege, sie in HA sichtbar zu machen:

1. **Ingress-Panel einbetten (empfohlen, zeigt die Liste 1:1 inkl. Sortierung):** eine `iframe`-Karte auf
   ein HA-Dashboard legen, die auf das FRITZ!Portal-Ingress-Panel zeigt:
   ```yaml
   type: iframe
   url: /hassio_ingress/<DEIN-INGRESS-SLUG>   # URL aus der geöffneten FRITZ!Portal-Seitenleiste übernehmen
   aspect_ratio: 75%
   ```
2. **Anzahl + Geräteliste als Sensor:** `sensor.fritzportal_online_devices` liefert als **Wert** die
   Anzahl aktiver Geräte (statistikfähig, z. B. für eine Verlaufskurve „Geräte online über den Tag") und
   trägt die komplette Liste der aktiven Geräte – nach letzter Aktivität sortiert – im **Attribut
   `active_hosts`** (je Eintrag `name`, `ip`, `type` = LAN/WLAN). So braucht es keine eigene Entität pro
   Gerät. Beispiel für eine Tabelle aus dem Attribut (mit der HACS-Karte `flex-table-card`):
   ```yaml
   type: custom:flex-table-card
   title: Aktive Geräte
   entities:
     include: sensor.fritzportal_online_devices
   columns:
     - name: Name
       data: active_hosts
       modify: x.name
     - name: IP
       data: active_hosts
       modify: x.ip
     - name: Typ
       data: active_hosts
       modify: x.type
   ```
   **Große Netze (ab v1.5.3):** Home Assistant speichert Attribute nur bis 16 KB je Entität. Bei vielen
   Geräten (ab ca. 80–100) verteilt FRITZ!Portal die Liste deshalb auf Teil-Entitäten:
   `sensor.fritzportal_online_devices` trägt Teil 1 und im Attribut `parts` die Anzahl der Teile, weitere
   Geräte stehen in `sensor.fritzportal_online_devices_2`, `_3` … (Diagnose-Entitäten). Ebenso bei
   `sensor.fritzportal_topology` (`nodes`) und `sensor.fritzportal_smarthome` (`devices`). Die
   Dashboard-Card setzt die Teile automatisch wieder zusammen; für eigene Karten die Teil-Entitäten
   mit einbeziehen (z. B. `include: sensor.fritzportal_online_devices*`).
   Oder schlicht als Markdown-Liste ohne Zusatzkarte:
   ```yaml
   type: markdown
   content: >
     {% for h in state_attr('sensor.fritzportal_online_devices','active_hosts') %}
     - **{{ h.name }}** · {{ h.ip }} · {{ h.type }}
     {% endfor %}
   ```

> Für die 1:1-Ansicht inkl. umschaltbarer Sortierung (Aktivität/IP/Name) ist die eingebettete
> Ingress-Ansicht weiterhin der direkte Weg; das `active_hosts`-Attribut ist der schlanke Weg für eine
> eigene Karte ohne Ingress.

### Einzelne Geräte in Home Assistant steuern (ab v1.5.2)

Jedes Gerät lässt sich einzeln an Home Assistant übergeben: Gerät in der **Geräteliste** öffnen → Karte **„Home Assistant"** → **„In Home Assistant bereitstellen"** auf **Ein**. FRITZ!Portal legt dann per MQTT ein eigenes HA-Gerät mit dem Namen des Geräts an – als Untergerät der FRITZ!Box – mit:

| Entität | Funktion |
|---|---|
| Schalter **Internetzugang** | `on` = Internet freigegeben, `off` = gesperrt – z. B. per Automation für das Kinder-Tablet |
| Button **Aufwecken (WoL)** | sendet Wake-on-LAN über die FRITZ!Box |
| Binärsensor **Online** | verbunden ja/nein; Attribute `ip`, `mac`, `connection`, `access_point`, `guest`, `last_activity` |
| Sensoren **IP-Adresse**, **Verbindung** | Diagnose-Werte (z. B. „WLAN · mi-router") |

Die Entity-IDs leitet Home Assistant aus dem Gerätenamen ab, z. B. `switch.kinder_tablet_internetzugang`. Änderungen im Panel (z. B. „Internet sperren") erscheinen sofort in HA und umgekehrt. Ausschalten entfernt das Gerät wieder aus HA; wird ein Gerät aus der FRITZ!Box gelöscht, räumt FRITZ!Portal es nach 5 Minuten automatisch auf.

Voraussetzungen: MQTT-Broker in HA (z. B. Mosquitto). Für Befehle aus HA muss außerdem eine Sitzung zur Box bestehen – am besten **„Sitzung dauerhaft aktiv halten"** einschalten.

```yaml
# Beispiel: Internet für das Kinder-Tablet um 20 Uhr sperren
automation:
  - alias: Kinder-Tablet abends offline
    triggers:
      - trigger: time
        at: "20:00:00"
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.kinder_tablet_internetzugang
```

### WLAN aus Home Assistant schalten

Jede WLAN/SSID (2,4 GHz, 5 GHz, 6 GHz, **Gastzugang**) wird – sofern ein MQTT-Broker eingerichtet ist –
als steuerbarer Schalter `switch.fritzportal_wlan_<N>` im „FRITZ!Portal"-Gerät registriert. Damit lässt
sich z. B. der Gastzugang per Knopf, Automation oder Sprachbefehl ein-/ausschalten. Ohne MQTT-Broker
erscheint der Status als Nur-Anzeige-Sensor `sensor.fritzportal_wlan_<N>` (kein Schalten möglich).

> **Voraussetzung:** Zum Schalten muss eine FRITZ!Box-Session bestehen. Wenn das Portal gerade **nicht**
> im Browser geöffnet ist, wird der Schaltbefehl nur ausgeführt, wenn `keep_session_alive: true` gesetzt
> ist. Außerdem braucht der FRITZ!Box-Benutzer Schreibrecht auf **„FRITZ!Box-Einstellungen"**.

### Internet-, Mesh- & Firmware-Sensoren (ab v1.4.7)

| Entität | Inhalt |
|---|---|
| `binary_sensor.fritzportal_wan_connected` | Internetverbindung an/aus – ideal für Automationen bei Ausfall; Attribute: Status, Anschlussart, IPv4/IPv6, Online-Zeit |
| `sensor.fritzportal_wan_access_type` | Anschlussart: DSL, Glasfaser, Kabel, Mobilfunk (LTE/5G), Ethernet |
| `sensor.fritzportal_external_ip` | Externe IPv4-Adresse |
| `sensor.fritzportal_dsl_downstream` / `_upstream` | DSL-Sync-Rate in Mbit/s (nur bei DSL-Anschluss) |
| `sensor.fritzportal_mesh_devices` | Anzahl verbundener Mesh-Geräte; Attribut `devices` mit Modell, Firmware, Verbindung, Clients; `total` inkl. getrennter |
| `sensor.fritzportal_topology` | Anzahl der Geräte im Netzwerk; Attribut `nodes` mit Name, Rolle, Zugangspunkt, LAN/WLAN und IP – Grundlage der Netzwerk-Grafik der Card (ab v1.5.1); aktualisiert bei Änderungen, nach Korrekturen im Panel sofort |
| `sensor.fritzportal_smarthome` | Anzahl erreichbarer Smart-Home-Geräte; Attribut `devices` mit Name, Gruppe/Raum, Typ, Schaltzustand, Leistung, Energie, Temperatur, Akku (ab v1.4.8) |
| `binary_sensor.fritzportal_firmware_update` | FRITZ!OS-Update verfügbar; Attribute: installierte/neue Version, Link zu den Versionshinweisen |

Die Entitäten erscheinen erst, wenn die FRITZ!Box die jeweiligen Daten liefert (z. B. keine DSL-Sensoren bei Kabel/Glasfaser).

### Events für Automationen (ab v1.4.7)

| Event | Wann | Daten |
|---|---|---|
| `fritzportal_new_device` | Ein bisher unbekanntes Gerät taucht im Heimnetz auf | `mac`, `ip`, `name`, `interface`, `guest` |
| `fritzportal_external_ip_changed` | Die externe IPv4-Adresse hat sich geändert | `old_ip`, `new_ip` |

Beispiel – Push-Nachricht bei neuem Gerät:

```yaml
automation:
  - alias: Neues Gerät im WLAN
    trigger:
      - platform: event
        event_type: fritzportal_new_device
    action:
      - service: notify.mobile_app_mein_handy
        data:
          message: "Neues Gerät: {{ trigger.event.data.name }} ({{ trigger.event.data.ip }})"
```

Beim allerersten Start merkt sich FRITZ!Portal nur die vorhandenen Geräte – Events kommen erst für danach neu auftauchende.

### Telefonie-Sensoren: letzte Anrufe in Home Assistant (ab v1.4.6)

Mit der Option **„Telefonie-Sensoren"** (System-Seite bzw. `ha_phone_sensors: true`) überträgt
FRITZ!Portal diese Sensoren an Home Assistant – via MQTT Discovery und/oder REST-API-Fallback:

| Sensor | Inhalt |
|---|---|
| `sensor.fritzportal_last_call` | Letzter Anruf (egal ob ein-/ausgehend); Attribut `recent_calls` mit den letzten 20 Anrufen (ab v1.4.8) |
| `sensor.fritzportal_last_incoming_call` | Letzter angenommener eingehender Anruf |
| `sensor.fritzportal_last_missed_call` | Letzter verpasster Anruf |
| `sensor.fritzportal_last_outgoing_call` | Letzter ausgehender Anruf (ab v1.5.3) |
| `sensor.fritzportal_last_rejected_call` | Letzter abgewiesener Anruf, z. B. durch Rufsperre (ab v1.5.5) |

**Einzelwerte (ab v1.5.3):** Für eingehend, verpasst, ausgehend und abgewiesen gibt es zusätzlich je drei eigene
Sensoren – praktisch z. B., um die Werte per MQTT an ein Display zu schicken oder direkt in Automationen
zu nutzen, ohne Attribute auszulesen:

| Sensor | Inhalt |
|---|---|
| `sensor.fritzportal_last_incoming_call_name` | Name aus dem Telefonbuch (`Unbekannt`, wenn kein Eintrag) |
| `sensor.fritzportal_last_incoming_call_number` | Rufnummer (`Unbekannt` bei unterdrückter Nummer) |
| `sensor.fritzportal_last_incoming_call_time` | Zeitpunkt als Zeitstempel (`device_class: timestamp`, Zeitzone aus HA) |

Dasselbe mit `last_missed_call_…`, `last_outgoing_call_…` und `last_rejected_call_…` (ab v1.5.5). Ohne passenden Anruf in der Liste steht
dort `-` bzw. bei der Zeit „unbekannt".

Der **Sensor-Wert** ist der Name der Gegenstelle (aus dem FRITZ!Box-Telefonbuch, Fallback: Rufnummer).
Details stehen als **Attribute** bereit: `number`, `name`, `date`, `timestamp` (ab v1.5.3), `duration`, `type`, `device`, `from`, `to`.
Damit lässt sich z. B. eine kleine Anruf-Card bauen:

```yaml
type: markdown
title: Telefon
content: >
  📞 **Letzter Anruf:** {{ states('sensor.fritzportal_last_call') }}
  ({{ state_attr('sensor.fritzportal_last_call','number') }})
  – {{ state_attr('sensor.fritzportal_last_call','date') }}

  📵 **Verpasst:** {{ states('sensor.fritzportal_last_missed_call') }}
  ({{ state_attr('sensor.fritzportal_last_missed_call','number') }})
  – {{ state_attr('sensor.fritzportal_last_missed_call','date') }}
```

> Die Sensoren sind **standardmäßig deaktiviert**, da nicht jeder Telefonie über die FRITZ!Box nutzt.
> Beim Deaktivieren werden die MQTT-Entitäten automatisch wieder aus HA entfernt. Der FRITZ!Box-Benutzer
> braucht die Berechtigung **„Sprachnachrichten, Faxnachrichten, FRITZ!App Fon und Anrufliste"**.

---

FRITZ!Portal funktioniert grundsätzlich mit allen Fritz!Box-Modellen, die TR-064 und `data.lua` unterstützen.
Die folgenden Modelle wurden von Nutzern getestet und laufen gut:

| Modell | Status | Anmerkungen |
|---|---|---|
| FRITZ!Box 7590 | ✅ Gut | Vollständig unterstützt |
| FRITZ!Box 7590 AX | ✅ Gut | DECT-Fix seit v1.3.8 |
| FRITZ!Box 7530 | ✅ Gut | DSL/PPPoE; Mesh-Ansicht eingeschränkt (Issue #5) |
| FRITZ!Box 6690 Cable | ✅ Gut | DECT-Fix seit v1.3.8 |
| FRITZ!Box 6591 Cable | ✅ Gut | Vollständig unterstützt seit DHCP-Fallback via data.lua seit v1.2.6 |
| FRITZ!Box 6490 Cable | ✅ Gut | Modell-Ermittlung und IP-Stats via Fallback seit v1.2.5 |
| FRITZ!Box 6860 5G | ✅ Gut | Probleme Download/Upload fix seit v1.4.4 |
| FRITZ!Box XXXX | ✅ Good | teste einfach dein Modell |

> **Hinweis:** Modelle, die nicht in dieser Liste stehen, funktionieren möglicherweise ebenfalls – sie wurden nur noch nicht explizit getestet.

---

## 🔄 So holt FRITZ!Portal die Daten von der FRITZ!Box

Kurz gesagt: zuerst die offizielle Schnittstelle, die Weboberfläche nur ergänzend, alles zwischengespeichert und gedrosselt. So bleibt die FRITZ!Box auch bei vielen Geräten entspannt und manche Werte erscheinen dafür etwas später.

**Zwei Quellen**

| Quelle | Was kommt daher | Hinweise |
|---|---|---|
| **TR-064** (offizielle AVM-Schnittstelle, Port 49000) | Geräteliste, Mesh, WAN/DSL, WLAN, Anrufliste, DECT, Ereignisprotokoll, Firmware-Status | wird immer bevorzugt; die komplette Geräteliste kommt in **einer** Anfrage |
| **Weboberfläche** (`data.lua`, Anmeldung wie im Browser) | nur, was TR-064 nicht liefert: CPU/RAM/Temperatur, Traffic-Zähler, Verbindungsdetails (LAN-Port, WLAN-Band), feste IP-Adressen | höchstens **2 Abfragen gleichzeitig** mit mind. **0,4 s Abstand**; eine Anmeldung wird wiederverwendet statt ständig neu angelegt |

**Ablauf nach dem Start des Add-ons**

1. **Anmeldung** an der FRITZ!Box: TR-064 und Weboberfläche. Mit „Sitzung dauerhaft aktiv halten" direkt beim Start, sonst beim ersten Öffnen des Panels.
2. **Panel öffnen:** Die zuletzt geladene Ansicht erscheint sofort aus dem Zwischenspeicher, aktualisiert wird im Hintergrund.
3. **HA-Sensoren:** System-Werte (CPU, RAM, Geräte online …) alle 60 s, Traffic alle 300 s (beides einstellbar). Mesh und Firmware kommen erstmals ca. **45 s** nach dem Start, danach im Traffic-Intervall. Die Netzwerk-Grafik der Card wird jede Minute geprüft und nur bei Änderungen gesendet – nach einer Korrektur unter „Verbindung & Zuordnung" **sofort** (wenige Sekunden).
4. **Feste IP-Adressen:** Abgleich im Hintergrund ab ca. **60 s** nach dem Start, siehe unten.

**Zwischenspeicher (Auswahl)** – so lange werden Daten wiederverwendet, bevor die Box erneut gefragt wird:

| Daten | gespeichert für |
|---|---|
| DECT-Status | 15 s |
| Mesh, WLAN, Ereignisprotokoll | 30 s |
| Geräteliste, WAN, Anrufliste | 60 s |
| feste IP-Adressen | 12 h (dauerhaft in `/data`) |

**Warum erscheinen feste IP-Adressen erst nach und nach?**
Aktuelle FRITZ!OS-Versionen melden eine DHCP-Reservierung („Diesem Netzwerkgerät immer die gleiche IPv4-Adresse zuweisen") weder in der Geräteliste noch per TR-064 – nur auf der Bearbeiten-Seite **jedes einzelnen Geräts**. FRITZ!Portal fragt diese Seiten deshalb im Hintergrund ab:

- **strikt nachrangig:** nur, wenn gerade keine andere Abfrage an die Weboberfläche wartet – Panel, Mesh, Geräte und Sensoren haben immer Vorrang
- in Portionen von 40 Geräten, aktive Geräte zuerst
- das Ergebnis wird in `/data` gespeichert (nach einem Neustart sofort da) und alle **12 h** aufgefrischt

Bei vielen Geräten kann der **erste** Abgleich daher einige Minuten dauern – das „FEST"-Kennzeichen taucht in dieser Zeit nach und nach auf. Die **Gerätedetails** fragen das jeweilige Gerät immer frisch ab, und eine im Panel zugewiesene oder entfernte feste IP wird sofort übernommen.

**Und wenn das Panel geschlossen ist?**
Nach 5 Minuten ohne Nutzung pausieren die Hintergrund-Abfragen (z. B. der CPU/RAM-Verlauf für die Dashboard-Kacheln). Die HA-Sensoren laufen weiter, solange eine Sitzung besteht – mit „Sitzung dauerhaft aktiv halten" also auch ohne geöffnetes Panel. Den Traffic-Verlauf sammelt der Server bei geschlossenem Panel nur mit der Option „Traffic-Verlauf serverseitig sammeln".

---

## 🐳 Lokal mit Docker bauen & testen

Für Entwicklung und Tests ohne Home Assistant:

```bash
# Repository klonen
git clone https://github.com/jayjojayson/FRITZ-Portal.git
cd FRITZ-Portal/fritz-portal

# Docker Image bauen
docker build -t fritz-portal-app .

# Container starten (Auto-Login via Umgebungsvariablen)
docker run --rm -p 3003:3003 \
  -e FRITZBOX_HOST=fritz.box \
  -e FRITZBOX_USER=admin \
  -e FRITZBOX_PASSWORD=geheim \
  fritz-portal-app
```

Danach im Browser öffnen: **http://localhost:3003**

> **Hinweis:** Ohne Home Assistant gibt es keine eigene Anmeldung – wer den Port erreicht, kann die FRITZ!Box steuern. Am besten den Zugriff einschränken, z. B. `-e FRITZPORTAL_ALLOWED_IPS=192.168.178.20,192.168.178.0/28` (einzelne IPs oder IPv4-Bereiche, kommagetrennt) oder den Port nur lokal freigeben (`-p 127.0.0.1:3003:3003`). Bei `-p` sieht der Container Aufrufe vom Docker-Host selbst oft als `172.17.0.1` – diese Adresse dann mit eintragen.

### Nur Frontend entwickeln (Vite Dev Server)

```bash
cd fritz-portal
npm install
npm run dev
```

Der Dev-Server läuft auf **http://localhost:5173** und proxyt API-Anfragen automatisch an den laufenden Express-Server.

---

## 📋 Changelog

Die vollständige Versionshistorie ist in [CHANGELOG_de.md](fritz-portal/CHANGELOG_de.md) zu finden (englisch: [CHANGELOG.md](fritz-portal/CHANGELOG.md)).

---

## 🤝 Mitwirkende

| | Beitrag |
|---|---|
| [@jayjojayson](https://github.com/jayjojayson) | Entwicklung & Pflege |
| [@Mistergatti](https://github.com/Mistergatti) | Italienische Übersetzung ([#36](https://github.com/jayjojayson/FRITZ-Portal/pull/36)) |
| [@Trizompa](https://github.com/Trizompa) | Verantwortungsvolle Meldung zum ungeschützten Zugriff im Heimnetz (GHSA-h565-vx6r-3rhv, behoben in v1.5.2) |

Danke auch an alle, die mit Fehlerberichten und Debug-Protokollen in den [Issues](https://github.com/jayjojayson/FRITZ-Portal/issues) geholfen haben. Beiträge sind willkommen – einfach einen Pull Request öffnen.

---

<p align="center">
  Made with ❤️ for the Home Assistant community © jayjojayson
</p>
