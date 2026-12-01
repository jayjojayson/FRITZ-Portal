<p align="center">
  <img src="fritz-portal/icon.png" alt="FRITZ!Portal Logo" width="140"/>
</p>

<p align="center">
  <strong>The modern Fritz!Box dashboard as a Home Assistant App</strong><br/>
  Real-time overview, network topology, HA sensors and more – all in one elegant interface. Easily rename devices, assign new IP addresses or block unwanted hosts directly from the app. Fully integrated into the Home Assistant UI via Ingress.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Home%20Assistant-App-41BDF5?logo=home-assistant&logoColor=white" alt="HA App"/>
  <img src="https://img.shields.io/badge/Version-1.5.5-blue" alt="Version"/>
  <img src="https://img.shields.io/badge/Architecture-amd64%20%7C%20aarch64%20%7C%20armhf-green" alt="Arch"/>
  <img src="https://img.shields.io/badge/License-MIT-lightgrey" alt="License"/>
  <img src="https://img.shields.io/badge/Downloads-55.0K-blue" alt="Downloads"/>
  <a href="README.md"><img src="https://img.shields.io/badge/README-De-lightblue" alt="Deutsch"/></a>
</p>
<p align="center">
If you like the App, I would appreciate a Star rating ⭐ from you. 🤗 
</p>

<div align="center">
  
[![Buy Me a Coffee](https://img.shields.io/badge/Ko--fi-Buy%20Me%20a%20Coffee-darkgreen?style=flat&logo=ko-fi&logoColor=white)](https://ko-fi.com/jayjojayson)
[![Support](https://img.shields.io/badge/%20-Support%20Me-darkgreen?style=flat&logo=paypal&logoColor=white)](https://www.paypal.me/quadFlyerFW)
</div>

<p align="center">
  <img src="fritz-portal/docs/images/screenshot-fritzportal-lite.png" alt="FRITZ!Portal dashboard (light) with calls and smart home" width="800"/>  
  <img src="fritz-portal/docs/images/screenshot-fritzportal-dark.png" alt="FRITZ!Portal dashboard (dark) with calls and smart home" width="800"/> 
  <img src="fritz-portal/docs/images/fritzportal-devices.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-device.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-mesh.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-telefon.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-traffic.png" alt="FRITZ!Portal network" width="800"/>
  <img src="fritz-portal/docs/images/fritzportal-card-dark.png" alt="FRITZ!Portal dashboard card" width="800"/>
</p>

---

## ✨ Features

| Area | What's included |
|---|---|
| **Dashboard** | 6 live tiles (model, CPU, RAM, temp, hosts, IP pool) with sparklines; `TRAFFIC.LIVE` chart and sortable `HOSTS.ACTIVE` list (by activity / IP / name) |
| **Device List** | All connected hosts with status, IP, MAC, connection type, sorting, search, internet blocking + **delete function for offline devices** |
| **Device Detail** | Rename device (with umlaut sanitiser), reserve a fixed DHCP IP, block/unblock internet, remove device from the FRITZ!Box list |
| **Network** | LAN, WAN, WLAN, DHCP – details at a glance; **Mesh topology visualisation** with mesh and radial network view; **WLAN on/off per SSID** (e.g. guest access); WLAN password editable inline |
| **Traffic** | Two sub-pages: **Traffic** – live download/upload chart (30 s tick, 30 min history) + online counter for Today, Yesterday, Week, Month, Last Month; **Online monitor** – utilization like the FRITZ!Box, split into home network/IPTV/guest network and priority classes (10/30/60 min) |
| **Telephony** | Call list (caller/called/device separated, type filter) and DECT handsets – **clean separation from SmartHome** (DECT actors like FRITZ!DECT 200/301 only appear under SmartHome) |
| **SmartHome** | All smart home devices incl. **Zigbee** (FRITZ!OS 8.20+ via the new Smart Home REST API, otherwise AHA) with temperature, target temperature, humidity, switch state, power, energy, battery and firmware |
| **System** | Fritz!Box model, firmware, uptime, serial number, reboot function; HA sensor configuration, debug logging, „keep session alive" and „collect traffic history on the server" toggles |
| **Dashboard card** | Own Lovelace card `custom:fritz-portal-card` in the portal look (system, internet, traffic with history, active devices with search/filter, mesh, WLAN switches, calls) – installed automatically |
| **HA Sensors** | CPU, RAM, temp, devices, free IPs, download, upload, traffic counters – automatically pushed as sensors to Home Assistant (with `state_class` → usable in statistics graphs) |
| **WLAN switches in HA** | Each WLAN/SSID (incl. guest access) is registered as a **controllable switch** (`switch.fritzportal_wlan_…`, via MQTT) or read-only sensor (REST) in HA – turn WLAN on/off straight from the HA dashboard |
| **MQTT Discovery** | Default transfer method: all sensors are registered via MQTT as a grouped „FRITZ!Portal" device in the HA device overview |
| **REST API Fallback** | Optionally enabled for users without an MQTT broker – sensors then appear as individual entities |
| **Languages** | **German / English / Italian** – switchable via the language pill in the header (DE → EN → IT), selection is persisted; on first visit the browser language is used |
| **Design & dark / light mode** | Reactive theme (TERMINAL.OS Slate · Blue) without page reload; with the **"▣ PORTAL" / "⌂ HA"** button in the header also in **Home Assistant style** – then using the fonts, colours and light/dark mode of the active HA theme (v1.5.4+) |
| **Ingress** | Full integration into the Home Assistant interface, no port forwarding required |

---

## 🚀 Installation in Home Assistant

### 1. Add the repository

1. In HA: **Settings → Apps → App Store**
2. Click **⋮ → Custom repositories** in the top right
3. Enter the URL:
   ```
   https://github.com/jayjojayson/FRITZ-Portal
   ```
4. Click **Add** → reload the page

### 2. Install the app

1. Search for **FRITZ!Portal** in the store and open it
2. Click **Install** (the build may take a few minutes)
3. Switch to **Configuration** and enter your credentials:

| Option | Description | Default |
|---|---|---|
| `fritzbox_host` | Hostname or IP of the Fritz!Box | `fritz.box` |
| `fritzbox_user` | Fritz!Box username | – |
| `fritzbox_password` | Fritz!Box password | – |
| `ha_push` | Send data to Home Assistant: sensors, switches and events. **Off = nothing is sent to HA at all, not via MQTT either**, and the FRITZ!Box is not polled in the background for it – for anyone who only uses the panel (v1.5.5+) | `true` |
| `ha_sensors` | Enable REST API fallback (only needed without MQTT broker). Only affects this transport – sending via MQTT is switched off with `ha_push` | `false` |
| `ha_sensors_interval` | System sensor interval (seconds) | `60` |
| `ha_sensors_traffic_interval` | Traffic sensor interval (seconds) | `300` |
| `ha_phone_sensors` | Enable telephony sensors: last call plus last incoming, missed, outgoing and rejected call (with number & name, each also as separate name/number/time sensors) as HA sensors – only useful if telephony runs through the FRITZ!Box | `false` |
| `keep_session_alive` | Keep the FRITZ!Box session permanently open – required for continuous HA sensor updates even when the portal is not actively opened. **Increases load on the FRITZ!Box and can compete with HA's built-in Fritz!SmartHome integration** – only enable when the sensors really must be updated 24/7. **Also required to switch WLAN from HA while the portal is not open.** | `false` |
| `traffic_history_server` | Continuously collect the download/upload history (last 30 min) on the server so the dashboard chart is fully filled immediately when you return – regardless of whether the portal was open. Costs slightly more FRITZ!Box load. Without this option the history is stored in the browser (localStorage) only. | `false` |
| `static_ip_scan` | Pace of the background check whether each device's IPv4 is permanently assigned: `fast` (complete within minutes, briefly high load), `gentle` (a few devices every 5 min, takes hours with many devices, hardly any load) or `auto` (fast as long as the box responds quickly) – v1.5.5+ | `auto` |
| `debug_logging` | Log all API requests (TR-064, data.lua) to the protocol – useful for troubleshooting, otherwise leave off | `false` |
| `dashboard_card` | Copy the dashboard card to `/config/www/fritz-portal/` on start and register it as a Lovelace resource | `true` |

4. **Save → Start**
5. Open via the Home Assistant **sidebar** (or "Open web UI" in the add-on). Direct access via `http://<ha-ip>:3003` is intentionally no longer possible since v1.5.2: that route worked without any login and would put the FRITZ!Box at risk (see changelog).

> **Note:** The app automatically logs in to the Fritz!Box with the configured credentials on startup – no manual login required.

> **Fritz!Box Permissions:** The Fritz!Box user you configure needs the following permissions, otherwise individual sections of the app will not work. Configurable in the **FRITZ!Box UI → System → FRITZ!Box Users → [Edit user]**:
>
> | Permission | Required for |
> |---|---|
> | **FRITZ!Box settings** | Model/firmware, CPU/RAM/temperature, reboot, WLAN configuration (incl. guest access on/off), DHCP reservations, deleting devices from the host list, internet blocking |
> | **Voicemail, fax messages, FRITZ!App Fon and call list** | Call list on the telephony page |
> | **Smart Home** | SmartHome devices (sockets, thermostats, sensors, blinds) |
> | **VPN** | optional, only if the box is reachable via VPN |
>
> Additionally the option **"Allow access for applications"** must be enabled under **Home Network → Network → Network Settings** – otherwise TR-064 requests are rejected with `401 Invalid Action`.

> **MQTT Discovery:** FRITZ!Portal **always sends sensor data via MQTT** to Home Assistant automatically. All sensors are registered as a single **„FRITZ!Portal"** device in the HA device overview, where they can be individually renamed, categorised and used on dashboards.
>
> **No MQTT broker available?** Enable the **REST API fallback** in the app configuration (`ha_sensors: true`) or directly in the FRITZ!Portal GUI. Sensors will then appear as individual entities under *Settings → Entities*. To avoid duplicate entities, only one method should be active at a time.
>
> **Uninstalling:** First click **System → "Remove from Home Assistant"** in the panel (v1.5.5+). The MQTT entries are stored as *retained* messages on the broker – without this step Home Assistant recreates the "FRITZ!Portal" device after every restart. The button deletes all FRITZ!Portal devices, sensors and switches (MQTT and REST) and switches sending off.
>
---

## 📊 Using the dashboard features in Home Assistant

The FRITZ!Portal dashboard shows **6 live tiles** (model, CPU, RAM, temperature, hosts, IP pool) with
**sparklines** (small 60-point trend curves right inside the tile), the `TRAFFIC.LIVE` chart below them
and the sortable `HOSTS.ACTIVE` list (switchable **by activity / IP / name** via the `↑↓` button in the
top-right of the panel). This rich view lives inside the portal itself – via **Ingress** it is embedded
directly in the HA interface without any port forwarding.

### FRITZ!Portal dashboard card (v1.4.7+)

FRITZ!Portal ships its own card for your HA dashboards – in the same terminal look as the portal. It is
**installed automatically** when the add-on starts (file copied to `/config/www/fritz-portal/`, registered as a
Lovelace resource). Then pick **"Add card" → "FRITZ!Portal"** in your dashboard or use YAML:

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-dark.png" alt="FRITZ!Portal dashboard card – all sections spread across three cards" width="900"/><br/>
  <sub>All sections spread across three cards (terminal look, dark) – sample data</sub>
</p>

```yaml
type: custom:fritz-portal-card
title: FRITZ!Box                 # optional
sections: [system, wan, traffic, traffic_stats, hosts, mesh, topology, wlan, phone, smarthome]   # optional, fixed order
hosts_limit: 8                   # devices shown while collapsed
hosts_sort: activity             # activity | ip | name
phone_count: 5                   # number of recent calls (1–20, v1.4.8+)
smarthome_group: group           # group (FRITZ!Box groups/rooms) | category (device type) | none
ha_style: false                  # true = Home Assistant's standard design instead of the terminal look
topology_view: network           # network graphic: network (clusters) | mesh (tree) – v1.5.1+
topology_names: false            # network graphic: show device names
topology_clients: true           # mesh tree: also show devices
topology_height: 0               # network graphic: max. height in px (0 = automatic, up to 80 % of the screen height) – v1.5.3+
topology_name_length: 16         # network graphic: characters per device name (8–40) – v1.5.3+
theme: auto                      # auto | dark | light
```

All options can also be set in the card's **visual editor** (native HA controls).

| Section | Content |
|---|---|
| `system` | CPU, RAM, temperature, devices online, free IPs – with utilisation bars, click opens the HA more-info dialog |
| `wan` | Internet status, access type, IPv4/IPv6, DSL sync, uptime |
| `traffic` | Live download/upload in Mbit/s, today's volume and 30-min history from HA history |
| `traffic_stats` | Traffic statistics table: today, yesterday, current week, current month, last month (received/sent) |
| `hosts` | Active devices with search, filter (all/LAN/WLAN/guest) and sorting (activity/IP/name); clicking the IP opens the device's web UI |
| `mesh` | FRITZ!Box and repeaters with model, firmware, link and client count ("2/3 online") |
| `topology` | Network graphic like in the panel: **Network** (cluster per access point) or **Mesh** (tree), switchable right in the card |
| `wlan` | WLAN switches (controllable with MQTT, otherwise read-only) |
| `phone` | The most recent calls, count set via `phone_count` (requires `ha_phone_sensors`) |
| `smarthome` | Smart home devices grouped by FRITZ!Box groups (rooms) or device type, with switch state, temperature, power and battery |

Sections without data are hidden automatically. Lovelace in **YAML mode**? Then add the resource yourself:
`url: /local/fritz-portal/fritz-portal-card.js`, `type: module`.

#### Examples

**1. Overview on three cards** (as in the picture above): instead of one long card, spread the sections across
several cards side by side – e.g. in a sections dashboard or a `horizontal-stack`:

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

**2. Compact tile, light or in HA style:** just the essentials – left in the light terminal look
(`theme: light`), right with `ha_style: true`, which makes the card use the fonts, colours and borders of the
active HA theme so it blends in like a standard card.

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-light.png" alt="FRITZ!Portal dashboard card – light and in Home Assistant style" width="800"/>
</p>

```yaml
type: custom:fritz-portal-card
title: FRITZ!Box
sections: [system, traffic, hosts]
hosts_limit: 8
theme: light          # or instead: ha_style: true
```

**3. Network graphic:** left the **Mesh** view as a tree (FRITZ!Box → repeaters → devices, LAN blue, WLAN green
dashed), right the **Network** view with one cluster per access point and names shown. Switch views at any time
with the buttons in the card and zoom with `–`/`+`; clicking a device opens its web UI.

<p align="center">
  <img src="fritz-portal/docs/images/fritzportal-card-topology.png" alt="FRITZ!Portal dashboard card – network graphic as mesh tree and as clusters" width="800"/>
</p>

```yaml
type: custom:fritz-portal-card
sections: [topology]
topology_view: mesh   # or network
topology_names: true  # names in the network view
```

**4. Calls only or smart home only** – e.g. for a wall tablet in the hallway:

```yaml
type: custom:fritz-portal-card
title: Calls
sections: [phone]
phone_count: 10
```

```yaml
type: custom:fritz-portal-card
title: Smart Home
sections: [smarthome]
smarthome_group: group   # by room; category = by device type
```

> 💡 Clicking a value (CPU, traffic, calls, smart home counter …) opens the entity's HA more-info dialog with its
> history. The card shows the data the add-on sends to HA – if a section stays empty, check the matching option
> in the add-on or in the panel under **System** (e.g. `ha_phone_sensors` for calls).

### Embedding sparkline tiles & traffic into your own HA dashboards

The values behind the tiles are available as HA sensors (`sensor.fritzportal_cpu`, `…_ram`,
`…_temperature`, `…_online_devices`, `…_free_ips`, `…_download_speed`, `…_upload_speed`). Since they
carry a `state_class` (as of v1.4.4), they can be used directly in **statistics graphs** and in HA's
**mini-graph / sparkline cards**. Example for a trend tile like in the portal:

```yaml
# requires the HACS card "mini-graph-card"
type: custom:mini-graph-card
name: CPU
entities:
  - sensor.fritzportal_cpu
hours_to_show: 0.5      # 30 min, like the portal sparkline
points_per_hour: 120
line_width: 2
```

### Getting an IP list of active devices onto the HA dashboard

The full `HOSTS.ACTIVE` list (hostname · IP · LAN/WLAN, sortable) is a portal-internal view. Two ways to
surface it in HA:

1. **Embed the Ingress panel (recommended, shows the list 1:1 including sorting):** add an `iframe` card to
   an HA dashboard pointing at the FRITZ!Portal Ingress panel:
   ```yaml
   type: iframe
   url: /hassio_ingress/<YOUR-INGRESS-SLUG>   # take the URL from the opened FRITZ!Portal sidebar entry
   aspect_ratio: 75%
   ```
2. **Count + device list as a sensor:** `sensor.fritzportal_online_devices` provides the number of active
   devices as its **value** (statistics-capable, e.g. for a „devices online over the day" trend) and carries
   the full list of active devices – sorted by last activity – in the **`active_hosts` attribute** (each
   entry has `name`, `ip`, `type` = LAN/WLAN). No separate entity per device needed. Example table from the
   attribute (using the HACS card `flex-table-card`):
   ```yaml
   type: custom:flex-table-card
   title: Active devices
   entities:
     include: sensor.fritzportal_online_devices
   columns:
     - name: Name
       data: active_hosts
       modify: x.name
     - name: IP
       data: active_hosts
       modify: x.ip
     - name: Type
       data: active_hosts
       modify: x.type
   ```
   **Large networks (v1.5.3+):** Home Assistant only stores attributes up to 16 KB per entity. With many
   devices (from about 80–100) FRITZ!Portal therefore splits the list across part entities:
   `sensor.fritzportal_online_devices` holds part 1 and the number of parts in the `parts` attribute,
   further devices are in `sensor.fritzportal_online_devices_2`, `_3` … (diagnostic entities). The same
   applies to `sensor.fritzportal_topology` (`nodes`) and `sensor.fritzportal_smarthome` (`devices`). The
   dashboard card merges the parts automatically; for your own cards include the part entities
   (e.g. `include: sensor.fritzportal_online_devices*`).
   Or simply as a markdown list without an extra card:
   ```yaml
   type: markdown
   content: >
     {% for h in state_attr('sensor.fritzportal_online_devices','active_hosts') %}
     - **{{ h.name }}** · {{ h.ip }} · {{ h.type }}
     {% endfor %}
   ```

> For the 1:1 view incl. switchable sorting (activity/IP/name) the embedded Ingress view remains the direct
> route; the `active_hosts` attribute is the lightweight way to build your own card without Ingress.

### Controlling individual devices from Home Assistant (v1.5.2+)

Each device can be handed over to Home Assistant individually: open the device in the **device list** → card **"Home Assistant"** → set **"Provide in Home Assistant"** to **On**. FRITZ!Portal then creates its own HA device via MQTT, named after the device – as a sub-device of the FRITZ!Box – with:

| Entity | Purpose |
|---|---|
| Switch **Internetzugang** (internet access) | `on` = internet allowed, `off` = blocked – e.g. via automation for the kids' tablet |
| Button **Aufwecken (WoL)** | sends Wake-on-LAN through the FRITZ!Box |
| Binary sensor **Online** | connected yes/no; attributes `ip`, `mac`, `connection`, `access_point`, `guest`, `last_activity` |
| Sensors **IP-Adresse**, **Verbindung** | diagnostic values (e.g. "WLAN · mi-router") |

Home Assistant derives the entity IDs from the device name, e.g. `switch.kids_tablet_internetzugang`. Changes in the panel (e.g. "Block internet") show up in HA immediately and vice versa. Switching off removes the device from HA again; if a device is deleted from the FRITZ!Box, FRITZ!Portal cleans it up automatically after 5 minutes.

Requirements: an MQTT broker in HA (e.g. Mosquitto). For commands from HA, a session to the box must exist – best enable **"Keep session alive permanently"**.

```yaml
# Example: block internet for the kids' tablet at 8 pm
automation:
  - alias: Kids tablet offline in the evening
    triggers:
      - trigger: time
        at: "20:00:00"
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.kids_tablet_internetzugang
```

### Switching WLAN from Home Assistant

Each WLAN/SSID (2.4 GHz, 5 GHz, 6 GHz, **guest access**) is registered as a controllable switch
`switch.fritzportal_wlan_<N>` inside the „FRITZ!Portal" device – provided an MQTT broker is set up. This
lets you toggle e.g. the guest network via button, automation or voice command. Without an MQTT broker the
state appears as a read-only sensor `sensor.fritzportal_wlan_<N>` (no switching possible).

> **Prerequisite:** switching requires an active FRITZ!Box session. When the portal is **not** currently
> open in a browser, the switch command is only executed if `keep_session_alive: true` is set. The
> FRITZ!Box user also needs write access to **„FRITZ!Box settings"**.

### Internet, mesh & firmware sensors (v1.4.7+)

| Entity | Content |
|---|---|
| `binary_sensor.fritzportal_wan_connected` | Internet connection on/off – ideal for outage automations; attributes: status, access type, IPv4/IPv6, uptime |
| `sensor.fritzportal_wan_access_type` | Access type: DSL, fiber, cable, mobile (LTE/5G), Ethernet |
| `sensor.fritzportal_external_ip` | External IPv4 address |
| `sensor.fritzportal_dsl_downstream` / `_upstream` | DSL sync rate in Mbit/s (DSL lines only) |
| `sensor.fritzportal_mesh_devices` | Number of connected mesh devices; attribute `devices` with model, firmware, link, clients; `total` incl. disconnected ones |
| `sensor.fritzportal_topology` | Number of devices in the network; attribute `nodes` with name, role, access point, LAN/Wi-Fi and IP – basis of the card's network graphic (v1.5.1+); updated on changes, immediately after corrections in the panel |
| `sensor.fritzportal_smarthome` | Number of reachable smart home devices; attribute `devices` with name, group/room, type, switch state, power, energy, temperature, battery (v1.4.8+) |
| `binary_sensor.fritzportal_firmware_update` | FRITZ!OS update available; attributes: installed/new version, release notes link |

Entities only appear once the FRITZ!Box delivers the respective data (e.g. no DSL sensors on cable/fiber).

### Events for automations (v1.4.7+)

| Event | When | Data |
|---|---|---|
| `fritzportal_new_device` | A previously unknown device appears in the home network | `mac`, `ip`, `name`, `interface`, `guest` |
| `fritzportal_external_ip_changed` | The external IPv4 address changed | `old_ip`, `new_ip` |

Example – push notification for a new device:

```yaml
automation:
  - alias: New device on the WLAN
    trigger:
      - platform: event
        event_type: fritzportal_new_device
    action:
      - service: notify.mobile_app_my_phone
        data:
          message: "New device: {{ trigger.event.data.name }} ({{ trigger.event.data.ip }})"
```

On the very first start FRITZ!Portal only remembers the existing devices – events are fired for devices appearing afterwards.

### Telephony sensors: recent calls in Home Assistant (v1.4.6+)

With the **"Telephony sensors"** option (System page or `ha_phone_sensors: true`) FRITZ!Portal pushes
these sensors to Home Assistant – via MQTT Discovery and/or the REST API fallback:

| Sensor | Content |
|---|---|
| `sensor.fritzportal_last_call` | Last call (incoming or outgoing); attribute `recent_calls` with the last 20 calls (v1.4.8+) |
| `sensor.fritzportal_last_incoming_call` | Last accepted incoming call |
| `sensor.fritzportal_last_missed_call` | Last missed call |
| `sensor.fritzportal_last_outgoing_call` | Last outgoing call (v1.5.3+) |
| `sensor.fritzportal_last_rejected_call` | Last rejected call, e.g. by call blocking (v1.5.5+) |

**Individual values (v1.5.3+):** For incoming, missed, outgoing and rejected there are three additional sensors
each – handy e.g. to send the values to a display via MQTT or to use them directly in automations
without reading attributes:

| Sensor | Content |
|---|---|
| `sensor.fritzportal_last_incoming_call_name` | Name from the phone book (`Unbekannt` if there is no entry) |
| `sensor.fritzportal_last_incoming_call_number` | Phone number (`Unbekannt` if withheld) |
| `sensor.fritzportal_last_incoming_call_time` | Time as a timestamp (`device_class: timestamp`, time zone from HA) |

The same with `last_missed_call_…`, `last_outgoing_call_…` and `last_rejected_call_…` (v1.5.5+). Without a matching call in the list the
value is `-`, or "unknown" for the time.

The **sensor value** is the name of the remote party (from the FRITZ!Box phone book, fallback: phone
number). Details are available as **attributes**: `number`, `name`, `date`, `timestamp` (v1.5.3+), `duration`, `type`, `device`,
`from`, `to`. Example of a small call card:

```yaml
type: markdown
title: Phone
content: >
  📞 **Last call:** {{ states('sensor.fritzportal_last_call') }}
  ({{ state_attr('sensor.fritzportal_last_call','number') }})
  – {{ state_attr('sensor.fritzportal_last_call','date') }}

  📵 **Missed:** {{ states('sensor.fritzportal_last_missed_call') }}
  ({{ state_attr('sensor.fritzportal_last_missed_call','number') }})
  – {{ state_attr('sensor.fritzportal_last_missed_call','date') }}
```

> The sensors are **disabled by default** since not everyone runs telephony through the FRITZ!Box.
> When disabled, the MQTT entities are automatically removed from HA again. The FRITZ!Box user needs the
> **"Voice messages, fax messages, FRITZ!App Fon and call list"** permission.

---

## 🖥️ Compatible FRITZ!Box Models

FRITZ!Portal works in principle with all FRITZ!Box models that support TR-064 and `data.lua`.
The following models have been tested by users and work well:

| Model | Status | Notes |
|---|---|---|
| FRITZ!Box 7590 | ✅ Good | Fully supported |
| FRITZ!Box 7590 AX | ✅ Good | DECT fix since v1.3.8 |
| FRITZ!Box 7530 | ✅ Good | DSL/PPPoE; mesh view limited (Issue #5) |
| FRITZ!Box 6690 Cable | ✅ Good | DECT fix since v1.3.8 |
| FRITZ!Box 6591 Cable | ✅ Good | Fully supported since DHCP fallback via data.lua since v1.2.6 |
| FRITZ!Box 6490 Cable | ✅ Good | Model detection and IP stats via fallback since v1.2.5 |
| FRITZ!Box 6860 5G | ✅ Good | Problem Download/Upload fix since v1.4.4 |
| FRITZ!Box XXXX | ✅ Good | try your model |

> **Note:** Models not listed here may also work – they simply haven't been explicitly tested yet.

---

## 🔄 How FRITZ!Portal fetches data from the FRITZ!Box

In short: the official interface first, the web interface only as a supplement, everything cached and throttled. This keeps the FRITZ!Box relaxed even with many devices – in return, some values show up a little later.

**Two sources**

| Source | What comes from it | Notes |
|---|---|---|
| **TR-064** (official AVM interface, port 49000) | device list, mesh, WAN/DSL, WLAN, call list, DECT, event log, firmware status | always preferred; the complete device list comes in **one** request |
| **Web interface** (`data.lua`, same login as in the browser) | only what TR-064 doesn't provide: CPU/RAM/temperature, traffic counters, connection details (LAN port, WLAN band), static IP addresses | at most **2 requests at a time** with at least **0.4 s** in between; one login is reused instead of creating new ones all the time |

**Sequence after the add-on starts**

1. **Login** to the FRITZ!Box: TR-064 and web interface. With "Keep session alive permanently" right at startup, otherwise when the panel is first opened.
2. **Opening the panel:** the last loaded view appears immediately from the cache and is refreshed in the background.
3. **HA sensors:** system values (CPU, RAM, devices online …) every 60 s, traffic every 300 s (both configurable). Mesh and firmware arrive about **45 s** after startup for the first time, then at the traffic interval. The card's network graphic is checked every minute and only sent when something changed – after a correction under "Connection & assignment" **immediately** (within seconds).
4. **Static IP addresses:** background sync starting about **60 s** after startup, see below.

**Caching (selection)** – how long data is reused before the box is asked again:

| Data | cached for |
|---|---|
| DECT status | 15 s |
| mesh, WLAN, event log | 30 s |
| device list, WAN, call list | 60 s |
| static IP addresses | 12 h (stored in `/data`) |

**Why do static IP addresses show up gradually?**
Current FRITZ!OS versions report a DHCP reservation ("Always assign this network device the same IPv4 address") neither in the device list nor via TR-064 – only on the edit page of **each individual device**. FRITZ!Portal therefore queries these pages in the background:

- **strictly low priority:** only when no other web interface request is waiting – the panel, mesh and sensors always come first
- in batches of 40 devices, active devices first
- the result is stored in `/data` (available right after a restart) and refreshed every **12 h**

With many devices, the **first** sync can therefore take a few minutes – the "STATIC" badge appears gradually during that time. The **device details** always query the device fresh, and a static IP assigned or removed in the panel takes effect immediately.

**And when the panel is closed?**
After 5 minutes without use, the more expensive background queries pause (e.g. the CPU/RAM history for the dashboard tiles). The HA sensors keep running as long as a session exists – with "Keep session alive permanently", even without the panel open. With the panel closed, the server only collects the traffic history if "Collect traffic history on the server" is enabled.

---

## 🐳 Build & test locally with Docker

For development and testing without Home Assistant:

```bash
# Clone the repository
git clone https://github.com/jayjojayson/FRITZ-Portal.git
cd FRITZ-Portal/fritz-portal

# Build the Docker image
docker build -t fritz-portal-app .

# Start the container (auto-login via environment variables)
docker run --rm -p 3003:3003 \
  -e FRITZBOX_HOST=fritz.box \
  -e FRITZBOX_USER=admin \
  -e FRITZBOX_PASSWORD=secret \
  fritz-portal-app
```

Then open in your browser: **http://localhost:3003**

> **Note:** Without Home Assistant there is no separate login – anyone who can reach the port can control the FRITZ!Box. It's best to restrict access, e.g. `-e FRITZPORTAL_ALLOWED_IPS=192.168.178.20,192.168.178.0/28` (single IPs or IPv4 ranges, comma-separated) or publish the port locally only (`-p 127.0.0.1:3003:3003`). With `-p`, the container often sees requests from the Docker host itself as `172.17.0.1` – add that address too.

### Frontend development only (Vite Dev Server)

```bash
cd fritz-portal
npm install
npm run dev
```

The dev server runs at **http://localhost:5173** and proxies API requests automatically to the running Express server.

---

## 📋 Changelog

The full version history can be found in [CHANGELOG.md](fritz-portal/CHANGELOG.md) (German: [CHANGELOG_de.md](fritz-portal/CHANGELOG_de.md)).


---

## 🤝 Contributors

| | Contribution |
|---|---|
| [@jayjojayson](https://github.com/jayjojayson) | Development & maintenance |
| [@Mistergatti](https://github.com/Mistergatti) | Italian translation ([#36](https://github.com/jayjojayson/FRITZ-Portal/pull/36)) |
| [@Trizompa](https://github.com/Trizompa) | Responsible disclosure of the unprotected access on the home network (GHSA-h565-vx6r-3rhv, fixed in v1.5.2) |

Thanks also to everyone who helped with bug reports and debug logs in the [issues](https://github.com/jayjojayson/FRITZ-Portal/issues). Contributions are welcome – just open a pull request.
---

<p align="center">
  Made with ❤️ for the Home Assistant community © jayjojayson
</p>
