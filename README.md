# Cine App

App de cartelera de cine hecha con React Native y Expo (SDK 58). Muestra las películas que están en cines usando la API de TMDB y al tocar una se ve su detalle (sinopsis, géneros, duración y puntuación).

Curso: Programación de Aplicaciones Móviles - VI ciclo
Práctica: Compilación y distribución de apps con EAS Build

## Cómo correrlo

```
npm install
npx expo start
```

Hay que crear un archivo `.env` copiando `.env.template` con la URL y la key de TMDB.

## Datos de la app

- Nombre: Cine App
- Package Android: com.alexcast.cineapp
- Bundle iOS: com.alexcast.cineapp
- Versión: 1.0.0

## Lo que hice en la práctica

1. Revisé que el proyecto esté en Expo 58 y corrí `npx expo install --check` y `npx expo-doctor`. Me salieron varios paquetes desactualizados, los arreglé con `npx expo install --fix` y ya pasó todo (20/20).
2. En el `app.json` puse el nombre de la app y el package de Android y el bundleIdentifier de iOS.
3. Inicié sesión en Expo con `eas login` y vinculé el proyecto con `eas build:configure`.
4. Configuré el `eas.json` con dos perfiles: `preview` para sacar el APK y `production` para el AAB.
5. Compilé el APK y lo instalé en el emulador MSI App Player (Android), porque mi celular es iPhone y no instala APK. Probé que cargue la cartelera y el detalle de una película sin Expo Go y sin Metro.
6. Compilé el AAB con el perfil production (no lo subí a Play Store porque no tengo cuenta de Play Console).

Un problema que encontré: el `.env` está en el `.gitignore` y EAS no lo sube, entonces el APK iba a salir sin la key de la API y no cargaría ninguna película. Lo solucioné creando las variables en Expo con `eas env:create` (para preview y production) y en cada perfil del `eas.json` puse `environment` para que el build las use. Así la key tampoco queda subida en el repositorio.

## Enlaces de los builds

- APK (preview): https://expo.dev/accounts/jash_cazt/projects/cine-app/builds/43ccde70-c04d-4bde-8615-13ea4133c68c
- AAB (production): https://expo.dev/accounts/jash_cazt/projects/cine-app/builds/c3ef1889-73be-481e-bbb2-ccdbd06dfdd1
- versionCode del AAB: 2 (el APK salió con el 1, como uso autoIncrement y appVersionSource remote Expo lleva la cuenta)

Las capturas están en la carpeta `evidencias`:

- `01-expo-doctor.png`: expo-doctor con 20/20
- `02-expo-config.png`: nombre, versión y package de la app
- `03-eas-whoami.png`: mi cuenta de Expo
- `04-eas-json.png`: perfiles preview y production
- `05-build-apk.png`: build del APK terminado
- `06-app-instalada.png`: Cine App instalada en MSI App Player
- `07-cartelera.png`: la app cargando la cartelera
- `08-detalle.png`: detalle de una película
- `09-build-aab.png`: build del AAB terminado
- `video-app.mp4`: video corto usando la app

## Checkpoints

**Paso 4:** si un compañero quiere instalar la app en su Android, uso el perfil preview porque me da un .apk que se instala directo. Si Google Play me pide el paquete, uso production que me da el .aab.

**Paso 6:** el apk y el aab tienen la misma app adentro, la diferencia es para qué sirven. El apk lo puedo pasar e instalar en cualquier celular, el aab no se puede instalar así nomás, es el formato que pide Google Play y ellos generan los apk para cada tipo de celular.

## Preguntas

**27. ¿Qué diferencia preview de production en el eas.json y qué archivo da cada uno?**

En preview puse `distribution: internal` y `buildType: apk`, o sea es para probar fuera de la tienda y me da un .apk. En production está `distribution: store`, `buildType: app-bundle` y `autoIncrement: true`, eso me da un .aab para la tienda y cada vez que compilo sube solo el número de versión interno.

**28. ¿Dónde se define el package de Android y por qué hay que conservarlo?**

Está en el `app.json` dentro de `android.package`, en mi caso `com.alexcast.cineapp`. Hay que mantenerlo porque es como el DNI de la app, si lo cambio Android y Play Store lo toman como otra app diferente y ya no se actualiza la que estaba instalada. Igual con la keystore, si cambia la firma tampoco deja actualizar.

**29. ¿Qué función probaste en el otro celular y cómo sabes que no dependía de Metro?**

Probé que cargue la cartelera de películas y entrar al detalle de una película. Como tengo iPhone, lo instalé en el emulador MSI App Player que es Android. La app la abrí desde su ícono, no desde Expo Go, y el APK de preview no se conecta a Metro, trae todo el código adentro, así que cargó solo con internet para la API.

**30. ¿Qué revisaste antes de compilar si tu app usa una API?**

Mi app usa la API de TMDB, así que revisé que la URL y la API key lleguen al build. Como dije arriba, el `.env` no se sube, por eso las registré como variables de entorno en Expo y el `eas.json` las toma con `environment`. También revisé que no esté usando localhost porque el celular de otra persona no puede entrar a mi laptop. No uso mapas ni ubicación, solo necesita internet.

**31. ¿Por qué hacer el eas build de iOS no significa que ya está en la App Store?**

Porque compilar solo te da el archivo .ipa. Para que salga en la App Store primero necesitas pagar la cuenta de Apple Developer, subir la app a App Store Connect, probarla en TestFlight, llenar toda la info de la ficha y privacidad y al final Apple la revisa y recién si la aprueban se publica.

## ¿Qué puedo publicar hoy sin pagar y qué necesita cuenta de tienda?

Sin pagar puedo compilar el APK y el AAB con la cuenta gratis de Expo y pasarle el APK a quien quiera para que lo instale. Para subir a Google Play necesito la cuenta de Play Console que cuesta 25 dólares una sola vez, y como sería cuenta nueva también tendría que hacer una prueba cerrada con 12 personas por 14 días antes de publicar. Para iPhone necesito el Apple Developer Program que cuesta 99 dólares al año, sin eso no puedo sacar la IPA ni usar TestFlight.
