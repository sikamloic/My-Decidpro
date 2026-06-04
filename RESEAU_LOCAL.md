# Accès Réseau Local

## Configuration

Le serveur de développement Vite est configuré pour écouter sur toutes les interfaces réseau (`0.0.0.0`).

## Lancer le Serveur

```bash
npm run dev
```

Le serveur démarrera sur le port **5173**.

## Accès depuis d'autres appareils

### 1. Trouver l'adresse IP de la machine hôte

**Windows :**
```bash
ipconfig
```
Cherchez l'adresse IPv4 (ex: `192.168.1.100`)

**Linux / macOS :**
```bash
ip addr show
# ou
ifconfig
```

### 2. Accéder depuis un autre appareil

Depuis n'importe quel appareil connecté au même réseau local (Wi-Fi ou Ethernet), ouvrez un navigateur et accédez à :

```
http://ADRESSE_IP:5173
```

**Exemple :**
```
http://192.168.1.100:5173
```

### 3. Accès depuis la machine hôte

Vous pouvez également accéder via :
- `http://localhost:5173`
- `http://127.0.0.1:5173`

---

## Dépannage

### Le port est déjà utilisé

Si le port 5173 est déjà utilisé, Vite utilisera automatiquement le port suivant disponible (5174, 5175, etc.). Vérifiez le message dans le terminal pour connaître le port effectif.

### Pare-feu Windows

Si l'accès ne fonctionne pas depuis d'autres appareils, vérifiez le pare-feu Windows :

1. Ouvrir **Pare-feu Windows Defender**
2. **Paramètres avancés**
3. **Règles de trafic entrant**
4. **Nouvelle règle** → **Port**
5. TCP → Port 5173 → **Autoriser la connexion**
6. Appliquer à tous les profils → Nommer la règle

### Pare-feu Linux (UFW)

```bash
sudo ufw allow 5173/tcp
```

### Pare-feu macOS

```bash
sudo /usr/libexec/ApplicationFirewall/socketfilterfw --add /path/to/node
```

---

## Production

Pour un déploiement en production sur le réseau local :

1. Build de l'application :
```bash
npm run build
```

2. Servir le dossier `dist` avec un serveur statique (ex: `serve`, `http-server`, nginx) configuré pour écouter sur `0.0.0.0`.

**Exemple avec `serve` :**
```bash
npx serve dist -l 5173 -h 0.0.0.0
```

---

## Sécurité

⚠️ **Attention** : Cette configuration expose l'application sur le réseau local. Assurez-vous que :
- Le réseau local est sécurisé (Wi-Fi avec mot de passe)
- L'application ne contient pas de données sensibles en développement
- Les données mockées ne sont pas utilisées en production
