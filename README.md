# CineHome

Server el cual nos carga una ruta local (o varias) y se encarga de renderizar componentes que representan cada video (compatible con la web) alojados a partir de la ruta padre establecida.

# Requesitos

Tener instalado en la herramienta FFmpeg y tenerlo en las variables de entorno del sistema, necesaria para el funcionamiento correcto del server.

# Database

Como ORM se usa Drizzle, el cual nos ayuda a comunicarnos con la DB (Sqlite), a su vez se usan cuatro schemas necesarios, los cuales son:

- SettingsTable

```ts
export const SettingsTable = sqliteTable("settings", {
  id: int().primaryKey({ autoIncrement: true }),
  path: text().notNull(),
});
```

- SqliteSequenceTable

```ts
const SqliteSequenceTable = sqliteTable("sqlite_sequence", {
  name: text().notNull(),
  seq: int().notNull(),
});
```

- UserTable

```ts
const userTable = sqliteTable("user", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  password: text().notNull(),
  phone_number: text().notNull(),
  expired_date: text().notNull(),
  is_connected: text().notNull(),
});
```

- VideoTable

```ts
const videoTable = sqliteTable("video", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  path: text().notNull(),
  setting_id: int().notNull(),
  thumbnail: text().notNull(),
});
```

# Server

El server al ejecutarse se empezara a escuchar en el puerto 3000. Y carga los videos con rutas estaticas, rutas que se podran ir agregando posteriormente. Asi quedaria el establecimiento de las rutas en el propio server.ts

```ts
const set_static_routes = async () => {
  const paths = await LoadPaths();
  paths.map((static_path) => {
    app.use("/media", express.static(static_path.path));
  });
};
app.use(
  "/thumbnails",
  express.static(path.join(__dirname, "..\\public\\thumbnails"))
);
set_static_routes();
```

# Scanner Module

El modulo scanner nos ayuda a poder realizar todos los trabajos necesarios usando las rutas padres dadas. En este podemos encontrar las siguientes funciones:

- LoadPaths
  Este se encarga de cargar todas las rutas guardadas en la DB, retornandolas en una lista.

- GetVideosList
  Esta funcion se encarga de retornar una lista con todos los videos compatibles (".mp4", ".webm" y ".ogg") que esten la ruta padre y subcarpetas.

- GenerateThumbnail
  Esta funcion se encarga de generar una miniatura para un video en especifico haciendo uso de la herramienta externa FFmpeg. Este obtiene inputPath, el cual es la ruta del video en cuestion y exporta un archivo de imagen .webp (mas compatible con la web) en la ruta especificada en el parametro outputPath

- DeleteUnusedThumbnails
  Esta funcion se encarga de eliminar todas las miniaturas que no se esten usando (las miniaturas que no esten relacionadas a ningun video que este en la DB).

Ya luego en index.ts se realiza la logica siguiente para ir rellenando la DB con las rutas de videos y thumbnails correspondientes, y luego de esto se verifica el desuso de miniaturas almacenadas.

# Middlewares

## checkAdminPermission

Este middleware nos permite verificar si el usuario esta autorizado a crearse una nueva cuenta.

## checkUser

Este middleware verifica si el usuario que esta conectado actualmente existe en la DB.

## checkExpiration

Este middleware verifica si el usuario tiene la cuenta vencida.

## checkIsAdmin

Este middleware verifica si el usuario es administrador.

# Rutas

## / -> GET

Esta ruta muestra los videos almacenados en la DB, empleando los middlewares: checkUser y checkExpiration. Luego de obtener los videos los renderiza en la plantilla folder.ejs.

## / -> POST

Esta ruta muestra los videos almacenados en la DB que coincidan o se asemejen con el parametro search, empleando los middlewares: checkUser y checkExpiration. Donde luego de obtener estos selectos videos los renderiza en la plantilla folder.ejs.

## /video

Al seleccionar un video (mostrados en la plantilla folder) este nos redirije a la URL "/videos/:id" (tambien protejidos con los middlewares: checkUser y checkExpiration), donde en la plantilla folder se carga directamente el id del video, siendo aqui que esta ruta nos responde con la renderizacion de la plantilla watch, cargando el video especificado.

## /access

Todos los middlewares en caso de fallar apuntan a esta ruta, la cual es la que contrala en acceso a la pagina desde un inicio, da permiso para la creacion de cuentas y de alli tambien se puede iniciar sesion con una cuenta ya creada que no este conectada en la actualidad.

## /user

La ruta /user esta destinada a trabajar directamente con los usuarios, donde la misma contiene en esecia otra subrutas destinadas para este proposito, entre ellas podemos encontrar:

- **/user/delete POST**: En esta ruta podremos eliminar un usuario en especifico.
- **/user/update POST**: En esta ruta se podra actualizar la fecha de expiracion del usuario.
- **/user/account POST**: En esta ruta se podra obtener la informacion del usuario en cuestion
- **/user/logout POST**: En esta ruta se podra cerrar la sesion del usuario.
- **/user/register GET**: En esta ruta se renderizara un formulario para crear un nuevo usuario, siempre y cuando checkAdminPermission verifique que se pueda crear la cuenta.
- **/user/register POST**: El server obtiene los datos del formulario, valida los campos y de ser correctos los procesa para ingresarlos en la DB.
- **/user/signin GET**: Este renderiza un formario tipico para que el usuario accesa con sus credenciales.
- **/user/signin POST**: Al momento de subir dicha informacion el server verifica si el usuario existe o es invalido alguno de sus campos.

## /admin

En la ruta admin tenemos el GET, el cual simplemente renderiza el archivo ejs admin. Pero por el lado POST, tenemos la logica necesaria para recoger y validar los datos establecidos por el usuario admin que tenga acceso a la ruta.
