# CineHome

Server el cual nos carga una ruta local y se encarga de renderizar las rutas a partir de esa ruta. Donde mostrara archivos de video que podrán ser vistos desde otros dispositivos conectados a la misma red.

# Rutas

## /

Esta ruta sirve para mostrar el contenido de una carpeta raíz definida en settings.content_path, clasificando cada ítem como carpeta o video, y renderizando una vista con esa información.

- fs.readdirSync(settings.content_path): Lee de forma síncrona todos los nombres de archivos y carpetas dentro del directorio especificado por settings.content_path.
- .map(...): Para cada nombre encontrado:
- Se construye la ruta completa con path.join(...).
- Se verifica si es un directorio con fs.statSync(...).isDirectory().
- Se devuelve un objeto con:
- name: el nombre del archivo o carpeta.
- type: "folder" si es un directorio, "video" si no lo es.

## /video

Esta ruta permite:

- Navegar por subdirectorios dentro de /videos.
- Ver carpetas como listas de contenido.
- Reproducir archivos de video directamente.
  Es ideal para una aplicación tipo explorador multimedia o servidor de archivos con interfaz web.

Tener en cuenta que usa una expresión regular para capturar cualquier ruta que empiece con /videos/ seguida de cualquier contenido y el contenido capturado se almacena en req.params[0].

### Paso 1: Obtener ruta relativa y absoluta

```ts
const relativePath = req.params[0] as string;
const fullPath = path.join(settings.content_path, relativePath);
```

- relativePath: la parte de la URL después de /videos/.
- fullPath: ruta absoluta combinando el directorio base (settings.content_path) con la ruta relativa.

### Paso 2: Verificar existencia

```ts
if (!fs.existsSync(fullPath)) {
  return res.status(404).send("No encontrado");
}
```

- Si la ruta no existe en el sistema de archivos, se devuelve un error 404.

### Paso 3: Verificar si es carpeta o archivo

```ts
const stat = fs.statSync(fullPath);

if (stat.isDirectory()) {
  // Mostrar contenido de la carpeta
} else {
  // Mostrar reproductor de video
}
```

- Se obtiene información del archivo con fs.statSync.
- Si es una carpeta, se listan sus contenidos.
- Si es un archivo, se asume que es un video y se prepara para reproducirlo.

### Si es carpeta: listar contenido:

```ts
const contents = fs.readdirSync(fullPath).map((name) => {
  const itemPath = path.join(fullPath, name);
  const isDir = fs.statSync(itemPath).isDirectory();
  return { name, type: isDir ? "folder" : "video" };
});
res.render("folder", { contents, currentPath: relativePath });
```

- Se lee el contenido de la carpeta.
- Cada ítem se clasifica como "folder" o "video".
- Se renderiza la vista "folder" con los datos.

### Si es archivo: mostrar reproductor:

```ts
res.render("watch", {
  videoPath: encodeURIComponent(relativePath),
  filename: path.basename(relativePath),
});
```

- Se renderiza la vista "watch" para reproducir el video.
- videoPath se codifica para evitar problemas con caracteres especiales.
- filename se extrae del path para mostrar el nombre del archivo.

## /admin

En la ruta admin tenemos el GET, el cual simplemente renderiza el archivo ejs admin. Pero por el lado POST, tenemos la logica necesaria para recoger y validar los datos establecidos por el usuario admin que tenga acceso a la ruta.

# Settings Class

La clase `Settings` gestiona la configuración del sistema, en particular la ruta donde se almacenan los contenidos multimedia. Esta clase permite leer, establecer y persistir la ruta de contenido en un archivo de configuración (`config.json`).

---

## 🧩 Propiedades

### `private config_path: string`

- Ruta del archivo de configuración.
- Valor por defecto: `"config.json"`.

### `public content_path: string`

- Ruta actual donde se almacenan los contenidos (videos o carpetas).
- Se inicializa en el constructor según la existencia y validez del archivo de configuración.

---

## 🏗️ Constructor

```ts
constructor();
```
