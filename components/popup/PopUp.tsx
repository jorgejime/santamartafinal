/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// FIX: Added FC to the React import.
import React, { FC } from 'react';
import './PopUp.css';

interface PopUpProps {
  onClose: () => void;
}

const PopUp: React.FC<PopUpProps> = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <h2>Bienvenido al Asistente de Mapas Interactivo</h2>
        <div className="popup-scrollable-content">
          <p>
            Este demo interactivo destaca la capacidad de Gemini y Grounding con Google Maps para entablar conversaciones en tiempo real, impulsadas por voz. Explora cualquier ciudad usando lenguaje natural y experimenta cómo Gemini aprovecha Google Maps para ofrecer información precisa y actualizada sobre comercios, turismo, servicios y mucho más.
          </p>
          <p>Para empezar:</p>
          <ol>
            <li>
              <span className="icon">play_circle</span>
              <div>Presiona el botón de <strong>&nbsp; Reproducir &nbsp;</strong> para iniciar la conversación.</div>
            </li>
            <li>
              <span className="icon">record_voice_over</span>
              <div><strong>Habla de forma natural &nbsp;</strong>para explorar la ciudad. Intenta decir:
              "Búscame cafeterías con buenas reseñas en Santa Marta."</div>
            </li>
            <li>
              <span className="icon">map</span>
              <div>Observa cómo el mapa se <strong>&nbsp; actualiza dinámicamente &nbsp;</strong> con
              las ubicaciones que encuentres.</div>
            </li>
            <li>
              <span className="icon">keyboard</span>
              <div>Alternativamente, <strong>&nbsp; escribe tus solicitudes &nbsp;</strong> en el
              cuadro de mensaje.</div>
            </li>
            <li>
              <span className="icon">tune</span>
              <div>Haz clic en el ícono de <strong>&nbsp; Configuración &nbsp;</strong> para personalizar la
              voz y el comportamiento de la IA.</div>
            </li>
          </ol>
        </div>
        <button onClick={onClose}>¡Entendido, a explorar!</button>
      </div>
    </div>
  );
};

export default PopUp;