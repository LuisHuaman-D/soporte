document.addEventListener("DOMContentLoaded", function () {
    const STORAGE_KEY = "exitModalShown";

    if (sessionStorage.getItem(STORAGE_KEY) === "true") {
        return;
    }

    const modalHTML = `
        <div id="exit-modal" role="dialog" aria-modal="true" aria-labelledby="exit-modal-title"
             style="display:none; position:fixed; z-index:99999; inset:0; width:100%; height:100%; background-color:rgb(0 0 0 / 94%); align-items:center; justify-content:center;">
            <div style="background:#fff; padding:0px; border-radius:12px; max-width:680px; width:97%; text-align:center; position:relative; box-shadow:0 4px 20px rgba(0,0,0,0.25);">
                <button id="close-exit-modal" type="button" aria-label="Cerrar ventana"
                        style="position:absolute; top:5px; right:5px; font-size:35px; line-height:1; background:none; border:none; cursor:pointer; color:#f10404;">&times;</button>
               <a class="bton-modal-banner " href="https://api.whatsapp.com/send?phone=+51972186481&amp;text=Hola!%20Luis%20requiero%20servicio%20t%C3%A9cnico%20mi%20equipo%20es:" target="_blank"> <img src="img/Soporte-tecnico-a-tu-alcance.png" alt="Soporte técnico de pc " style="width:100%;"></a>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modal = document.getElementById("exit-modal");
    const closeBtn = document.getElementById("close-exit-modal");

    if (!modal || !closeBtn) return;

    function showModal() {
        if (sessionStorage.getItem(STORAGE_KEY) === "true") return;
        modal.style.display = "flex";
        sessionStorage.setItem(STORAGE_KEY, "true");
    }

    function hideModal() {
        modal.style.display = "none";
    }

    document.addEventListener("mouseout", function (e) {
        if (!e.relatedTarget && !e.toElement && e.clientY <= 0) {
            showModal();
        }
    });

    closeBtn.addEventListener("click", hideModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.style.display === "flex") {
            hideModal();
        }
    });
});