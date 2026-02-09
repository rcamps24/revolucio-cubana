# Com publicar el Simulador a Internet (Pas Final)

Fantàstic! He configurat tot el Git al teu ordinador. Ara només et falta posar-ho online.

Seguiex aquests **3 passos exactes**:

1. **Ves a GitHub**:
   - Obre [https://github.com/new](https://github.com/new) i identifica't.
   - Posa de nom al repositori: `revolucio-cubana`.
   - IMPORTANT: Deixa **desmarcada** l'opció "Initialize with a README".
   - Clica el botó verd "Create repository".

2. **Connecta el teu ordinador**:
   - A la pantalla següent, busca on posa **"…or push an existing repository from the command line"**.
   - Copia les línies que surten allà. Seran semblants a:
     ```bash
     git remote add origin https://github.com/EL_TEU_NOM/revolucio-cubana.git
     git push -u origin main
     ```
   - Obre una terminal a la carpeta del projecte (o fes servir la que tinguis oberta) i **enganxa-les**.
   - Et demanarà usuari i contrasenya (o token) de GitHub. Introducteix-los.

3. **Activa la Web**:
   - Torna a la web del teu repositori a GitHub.
   - Ves a **Settings** > **Pages** (al menú de l'esquerra).
   - A "Source", selecciona la branca **`main`** i clica **Save**.
   - Espera 1 minut i refresca la pàgina. T'apareixerà l'enllaç del teu joc! (Ex: `https://el-teu-nom.github.io/revolucio-cubana/`).

Ja ho tens!
