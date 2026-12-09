# Cine App

Práctica de laboratorio: Compilación y distribución de apps (EAS Build)

App de cartelera de cine hecha con React Native y Expo SDK 58, usa la API de TMDB.

Package: com.alexcast.cineapp
Versión: 1.0.0

## Builds

- APK (preview): https://expo.dev/accounts/jash_cazt/projects/cine-app/builds/43ccde70-c04d-4bde-8615-13ea4133c68c
- AAB (production): https://expo.dev/accounts/jash_cazt/projects/cine-app/builds/c3ef1889-73be-481e-bbb2-ccdbd06dfdd1

Las capturas y el video están en la carpeta `evidencias`. El APK lo probé en el emulador MSI App Player porque mi celular es iPhone, y en el iPhone la abrí con Expo Go.

## Checkpoints

Paso 4: para que un compañero instale la app en Android uso el perfil preview, que da un .apk. Para Google Play uso production, que da un .aab.

Paso 6: package com.alexcast.cineapp, versión 1.0.0, número interno de compilación 2. El apk y el aab tienen la misma app pero el apk se instala directo y el aab es para subirlo a Google Play.

## Preguntas

27. Muestra en tu eas.json qué diferencia las instrucciones para preview y production. ¿Qué archivo produce cada una en Android?

En preview está `distribution: internal` y `buildType: apk`, entonces genera un .apk para instalar fuera de la tienda. En production está `distribution: store`, `buildType: app-bundle` y `autoIncrement: true`, genera un .aab para la tienda y sube el número de compilación cada vez.

28. ¿Dónde se define el package Android de tu app y por qué importa conservarlo al generar una actualización?

En el app.json en `android.package`. Hay que conservarlo porque Android identifica la app por ese package, si lo cambio se instala como otra app y no se actualiza la que ya estaba. También tiene que ser la misma firma (keystore).

29. ¿Qué función de tu aplicación elegiste comprobar en otro teléfono y cómo verificaste que no dependía de Metro?

Que cargue la cartelera y abrir el detalle de una película. La abrí desde su ícono en el emulador, no desde Expo Go, y cargó igual sin tener el servidor de Expo prendido.

30. Si tu app usa una API, ubicación o mapas, ¿qué dato, permiso o servicio revisaste antes de compilar?

Usa la API de TMDB. Revisé que la URL y la API key lleguen al build, porque el .env no se sube a EAS. Las puse como variables de entorno en Expo y en el eas.json cada perfil tiene su `environment`. También que no use localhost.

31. ¿Por qué haber completado eas build para iOS no implica que la app ya esté publicada en App Store?

Porque el build solo genera el archivo .ipa. Para publicarla hay que tener la cuenta de Apple Developer, subirla a App Store Connect, probarla en TestFlight, llenar la ficha y esperar que Apple la revise y la apruebe.

## ¿Qué podría publicar hoy sin pagar y qué requiere una cuenta de tienda?

Sin pagar puedo compilar el APK y el AAB con la cuenta gratis de Expo y compartir el APK para que lo instalen. Para subirlo a Google Play necesito la cuenta de Play Console (25 dólares una vez) y para iPhone el Apple Developer Program (99 dólares al año).
