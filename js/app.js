const container = document.getElementById("diagnostic-container");

let currentGuide = "";

function openModal(content) {
  container.classList.add("active");
  container.innerHTML = `
        <div class="modal-wrapper">
            ${content}
        </div>
    `;
}

function updateDashboard(status, temp, performance) {
  console.log(status, temp, performance);
  document.getElementById("status").innerText = status;
  document.getElementById("temp").innerText = temp;
  document.getElementById("performance").innerText = performance;
}

function startDiagnosis() {
  openModal(`
        <div class="card">
            <h3>¿Cuál es el principal problema?</h3>

            <button onclick="slowDiagnosis()">Mi equipo está lento</button>
            <br><br>

            <button onclick="heatDiagnosis()">Mi equipo se calienta</button>
            <br><br>

            <button onclick="noiseDiagnosis()">Mi equipo hace ruido</button>
            <br><br>

            <button onclick="storageDiagnosis()">Tengo poco almacenamiento</button>
            <br><br>

            <button onclick="resetView()">Cerrar</button>
        </div>
    `);
}

/* LENTITUD */

function slowDiagnosis() {
  openModal(`
        <div class="card">
            <h3>¿Desde cuándo notas lentitud?</h3>

            <button onclick="recentSlow()">Hace poco</button>
            <br><br>

            <button onclick="oldSlow()">Desde hace meses</button>
            <br><br>

            <button onclick="startDiagnosis()">Atrás</button>
        </div>
    `);
}

function recentSlow() {
  openModal(`
        <div class="card">
            <h3>¿Instalaste programas recientemente?</h3>

            <button onclick="softwareOverload()">Sí</button>
            <br><br>

            <button onclick="tempFiles()">No</button>
        </div>
    `);
}

function softwareOverload() {
  updateDashboard("Advertencia", "46°C", "64%");
  showResult(
    "Sobrecarga detectada. Desinstala software reciente y optimiza procesos.",
    "optimization",
  );
}

function tempFiles() {
  updateDashboard("Advertencia", "44°C", "70%");
  showResult("Acumulación de archivos temporales detectada.", "optimization");
}

function oldSlow() {
  openModal(`
        <div class="card">
            <h3>¿Tu equipo tiene SSD?</h3>

            <button onclick="ramIssue()">Sí</button>
            <br><br>

            <button onclick="ssdUpgrade()">No</button>
        </div>
    `);
}

function ramIssue() {
  updateDashboard("Crítico", "50°C", "45%");
  showResult("Se recomienda ampliar memoria RAM.", "hardware");
}

function ssdUpgrade() {
  updateDashboard("Crítico", "48°C", "38%");
  showResult("Se recomienda migrar de HDD a SSD.", "hardware");
}

/* CALOR */

function heatDiagnosis() {
  openModal(`
        <div class="card">
            <h3>¿Cuándo se calienta?</h3>

            <button onclick="idleHeat()">Sin usarlo mucho</button>
            <br><br>

            <button onclick="heavyHeat()">Con programas pesados</button>
        </div>
    `);
}

function idleHeat() {
  updateDashboard("Alerta", "74°C", "66%");
  showResult(
    "Posible acumulación de polvo o ventilación obstruida.",
    "idleheat",
  );
}

function heavyHeat() {
  updateDashboard("Crítico", "82°C", "52%");
  showResult("Revisar pasta térmica y sistema de enfriamiento.", "heavyheat");
}

/* RUIDO */

function noiseDiagnosis() {
  openModal(`
        <div class="card">
            <h3>¿Qué tipo de ruido escuchas?</h3>

            <button onclick="fanNoise()">Zumbido</button>
            <br><br>

            <button onclick="clickNoise()">Golpeteo</button>
        </div>
    `);
}

function fanNoise() {
  updateDashboard("Advertencia", "58°C", "77%");
  showResult("Ventiladores requieren limpieza.", "hardware");
}

function clickNoise() {
  updateDashboard("Crítico", "61°C", "58%");
  showResult("Posible falla mecánica en disco duro.", "hardware");
}

/* ALMACENAMIENTO */

function storageDiagnosis() {
  openModal(`
        <div class="card">
            <h3>¿Cuánto espacio libre tienes?</h3>

            <button onclick="lowSpace()">Menos del 10%</button>
            <br><br>

            <button onclick="mediumSpace()">Entre 10% y 30%</button>
        </div>
    `);
}

function lowSpace() {
  updateDashboard("Alerta", "45°C", "60%");
  showResult("Liberación urgente de espacio requerida.", "storage");
}

function mediumSpace() {
  updateDashboard("Advertencia", "43°C", "74%");
  showResult("Optimización preventiva recomendada.", "storage");
}

function showResult(message, guideType) {
  if (!guideType) {
    console.error("guideType no fue enviado");
  }

  currentGuide = guideType;

  openModal(`
        <div class="card">
            <h3>Diagnóstico Inteligente</h3>
            <p>${message}</p>
            <br>
            <button onclick="resetDashboard(); startDiagnosis()">
    Nuevo diagnóstico
</button>
            <button onclick="showSpecialGuide()">Ver guía recomendada</button>
        </div>
    `);
}

function showGuides() {
  openModal(`
        <div>
            <h2 style="margin-bottom:25px; color:#38bdf8;">
                Biblioteca de Mantenimiento
            </h2>

            <div class="guides-container">

                <div class="card">
                    <h3>🧹 Limpieza Física</h3>
                    <p>Previene sobrecalentamiento y acumulación de polvo.</p>
                    <br>
                    <p>• Limpia rejillas</p>
                    <p>• Usa aire comprimido</p>
                    <p>• Evita humedad</p>
                </div>

                <div class="card">
                    <h3>⚡ Optimización</h3>
                    <p>Mejora velocidad y rendimiento.</p>
                    <br>
                    <p>• Desactiva inicio automático</p>
                    <p>• Borra temporales</p>
                    <p>• Reinicia periódicamente</p>
                </div>

                <div class="card">
                    <h3>💾 Almacenamiento</h3>
                    <p>Evita saturación del sistema.</p>
                    <br>
                    <p>• Libera espacio</p>
                    <p>• Organiza archivos</p>
                    <p>• Usa almacenamiento externo</p>
                </div>

                <div class="card">
                    <h3>🔧 Hardware</h3>
                    <p>Extiende la vida útil del equipo.</p>
                    <br>
                    <p>• Revisa RAM</p>
                    <p>• Evalúa SSD</p>
                    <p>• Verifica ventiladores</p>
                </div>

                <div class="card">
                    <h3>🔄 Actualizaciones</h3>
                    <p>Mantén estabilidad y seguridad.</p>
                    <br>
                    <p>• Actualiza drivers</p>
                    <p>• Sistema operativo</p>
                    <p>• Antivirus vigente</p>
                </div>

                <div class="card">
                    <h3>🛡️ Seguridad</h3>
                    <p>Protege información del usuario.</p>
                    <br>
                    <p>• Contraseñas seguras</p>
                    <p>• Copias de respaldo</p>
                    <p>• Escaneo antivirus</p>
                </div>

            </div>

            <div style="margin-top:30px;">
                <button onclick="startDiagnosis()">Ir al diagnóstico</button>
                <button onclick="resetView()">Cerrar</button>
            </div>
        </div>
    `);
}

function showSpecialGuide() {
  console.log(currentGuide);
  let guideContent = "";

  switch (currentGuide) {
    case "optimization":
      guideContent = `
                <h3>Guía de Optimización</h3>
                <p>• Desactiva programas de inicio innecesarios</p>
                <p>• Elimina archivos temporales</p>
                <p>• Ejecuta liberador de espacio</p>
                <p>• Reinicia el sistema regularmente</p>
            `;
      break;

    case "idleheat":
      guideContent = `
    <h2>🌡️ Sobrecalentamiento en reposo</h2>

    <div class="guide-step">
        <h3>Paso 1</h3>
        <p>Apaga completamente la laptop y desconéctala de la corriente.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 2</h3>
        <p>Limpia las rejillas de ventilación usando aire comprimido.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 3</h3>
        <p>Evita usar la laptop sobre camas o superficies blandas.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 4</h3>
        <p>Revisa programas activos en segundo plano desde el Administrador de tareas.</p>
    </div>

    <div class="guide-warning">
        ⚠️ No bloquees las salidas de aire del equipo.
    </div>

    <div class="guide-result">
        ✅ La temperatura debería estabilizarse durante el uso normal.
    </div>
`;
      break;

    case "heavyheat":
      guideContent = `
    <h2>🔥 Sobrecalentamiento bajo carga</h2>

    <div class="guide-step">
        <h3>Paso 1</h3>
        <p>Cierra aplicaciones pesadas o videojuegos innecesarios.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 2</h3>
        <p>Verifica el uso de CPU y RAM desde el Administrador de tareas.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 3</h3>
        <p>Limpia ventiladores y ventilas del sistema.</p>
    </div>

    <div class="guide-step">
        <h3>Paso 4</h3>
        <p>Considera reemplazar la pasta térmica o usar una base de enfriamiento.</p>
    </div>

    <div class="guide-warning">
        ⚠️ El calor excesivo puede reducir la vida útil del procesador.
    </div>

    <div class="guide-result">
        ✅ El sistema debería mantener temperaturas más estables.
    </div>
`;
      break;

    case "hardware":
      guideContent = `
                <h3>Guía de Hardware</h3>
                <p>• Revisa conexiones internas</p>
                <p>• Verifica estado del ventilador</p>
                <p>• Evalúa cambio de disco duro</p>
                <p>• Considera ampliar RAM</p>
            `;
      break;

    case "storage":
      guideContent = `
                <h3>Guía de Almacenamiento</h3>
                <p>• Elimina archivos duplicados</p>
                <p>• Desinstala programas no usados</p>
                <p>• Vacía papelera</p>
                <p>• Migra archivos a nube</p>
            `;
      break;

    default:
      guideContent = `
                <h3>Guía General</h3>
                <p>Mantenimiento preventivo básico.</p>
            `;
  }

  openModal(`
        <div class="card">
            ${guideContent}
            <br>
            <button onclick="startDiagnosis()">Nuevo diagnóstico</button>
            <button onclick="resetView()">Cerrar</button>
        </div>
    `);
}

function resetView() {
  container.classList.remove("active");
  container.innerHTML = "";
}

function resetDashboard() {
  updateDashboard("Óptimo", "42°C", "89%");
}
