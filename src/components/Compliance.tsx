import React from 'react';
import { PlanConfig } from '../types';
import { ShieldCheck, Users, Ban, FileWarning, ArrowRightLeft, BookOpen, CheckSquare } from 'lucide-react';

export default function Compliance({ config }: { config: PlanConfig }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-orange-500/10 rounded-xl border border-orange-500/20">
          <ShieldCheck className="text-orange-400" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-light text-white tracking-tight">Manual de Cumplimiento Legal</h2>
          <p className="text-gray-400 text-sm mt-1">
            Estructuración de Levantamiento de Capital Privado bajo la <span className="text-orange-300">NCG N° 336</span> de la CMF
          </p>
        </div>
      </div>

      <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-5 mb-8">
        <p className="text-sm text-gray-300 leading-relaxed">
          La <strong>Norma de Carácter General N° 336</strong> permite realizar ofertas de valores sin necesidad de inscripción en el Registro de Valores, por no ser considerada pública. Para operar dentro del marco legal, se deben cumplir obligatoriamente los siguientes <strong className="text-white">cinco pilares de control</strong>. Si falla solo uno, pasa a ser una oferta pública ilegal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pilar 1 */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] rounded-full transition-opacity group-hover:bg-blue-500/10" />
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <Users className="text-blue-400" size={18} />
            1. Límites Numéricos y Calificación
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">A. Inversionistas Calificados</h4>
              <p className="text-sm text-gray-300">
                Regulados bajo NCG N° 216 o personas que acrediten inversiones líquidas &gt; UF 10.000. <strong className="text-green-400">Sin límite de cantidad</strong>.
              </p>
            </div>
            <div className="h-px bg-white/5 w-full"></div>
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">B. Inversionistas Retail (No Calificados)</h4>
              <p className="text-sm text-gray-300 mb-2">
                Aplica la <strong>Regla de los 12 meses móviles</strong>:
              </p>
              <ul className="list-disc pl-4 text-sm text-gray-400 space-y-1">
                <li>Máx. <strong className="text-white">250</strong> personas a quienes se les ofrezca.</li>
                <li>Máx. <strong className="text-white">50</strong> adquirentes (que invierten efectivamente).</li>
                <li>Riesgo: <em>"Efecto Goteo"</em> por acumulación en el plazo móvil.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pilar 2 */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[50px] rounded-full transition-opacity group-hover:bg-red-500/10" />
          <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
            <Ban className="text-red-400" size={18} />
            2. Canales de Comunicación
          </h3>
          <p className="text-sm text-gray-300 mb-4">La oferta debe ser dirigida y confidencial. Prohibido difusión masiva.</p>
          
          <div className="space-y-4">
            <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-lg">
              <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Prohibido</h4>
              <ul className="list-disc pl-4 text-sm text-gray-400 space-y-1">
                <li>Redes sociales (LinkedIn, Instagram, etc.)</li>
                <li>Webs abiertas sin control (sección "Inversores").</li>
                <li>Webinars masivos, prensa o publicidad pagada.</li>
              </ul>
            </div>
            <div className="p-3 bg-green-500/5 border border-green-500/10 rounded-lg">
              <h4 className="text-xs font-bold text-green-400 uppercase tracking-wider mb-2">Permitido</h4>
              <ul className="list-disc pl-4 text-sm text-gray-400 space-y-1">
                <li>Emails 1-a-1 personalizados.</li>
                <li>Reuniones privadas pre-agendadas.</li>
                <li>Plataformas cerradas con Login (previo NDA).</li>
                <li>Redes de Ángeles registradas.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pilar 4 y 5 Integrados (Layout adaptado) */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative overflow-hidden group md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
              <ArrowRightLeft className="text-purple-400" size={18} />
              4. Restricción de Circulación
            </h3>
            <p className="text-sm text-gray-300 mb-2">
              Evitar que compradores iniciales conviertan la inversión en pública.
            </p>
            <ul className="list-disc pl-4 text-sm text-gray-400 space-y-2">
              <li>Debe estipularse contractualmente (Pacto o Estatutos) la restricción de libre transferencia.</li>
              <li>Limitación a ofertas públicas futuras (salvo inscripción CMF).</li>
              <li>El Gerente General debe rechazar traspasos que infrinjan la norma.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
              <BookOpen className="text-yellow-400" size={18} />
              5. Principio de Realidad
            </h3>
            <p className="text-sm text-gray-300 mb-2">
              No Fraccionamiento (La "Trampa del Multirut").
            </p>
            <ul className="list-disc pl-4 text-sm text-gray-400 space-y-2">
              <li>No se puede engañar el límite creando múltiples sociedades (Ej. Holding A, B, C de 45 personas c/u).</li>
              <li>La CMF consolida ofertas temporalmente conectadas o del mismo grupo.</li>
              <li>Resultado: Oferta pública integrada e ilícito por superar límite de 50 (Retail).</li>
            </ul>
          </div>
        </div>

      </div>

      {/* Pilar 3: Disclaimer */}
      <div className="bg-orange-900/20 border border-orange-500/30 rounded-xl p-6">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
          <FileWarning className="text-orange-400" size={18} />
          3. Deber de Información y Disclaimer NCG 336
        </h3>
        <p className="text-sm text-gray-300 mb-4">
          Debe incluirse literal al inicio o al final de todos los Pitch Decks, Memorándums y Term Sheets:
        </p>
        <div className="bg-black/50 p-6 rounded border border-orange-500/20 font-serif italic text-sm text-gray-400 leading-relaxed shadow-inner">
          "INFORMACIÓN EXIGIDA POR LA NORMA DE CARÁCTER GENERAL N° 336 DE LA COMISIÓN PARA EL MERCADO FINANCIERO (CMF):<br/><br/>
          La presente oferta se acoge a la Norma de Carácter General N° 336 de la Comisión para el Mercado Financiero (CMF). La oferta versa sobre valores no inscritos en el Registro de Valores o en el Registro de Valores Extranjeros que lleva la CMF, por lo que tales valores no están sujetos a la fiscalización de ésta. Por tratarse de valores no inscritos, no existe obligación por parte del emisor de entregar en Chile información pública respecto de estos valores. Estos valores no podrán ser objeto de oferta pública mientras no sean inscritos en el registro de valores correspondiente."
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
          <CheckSquare className="text-green-400" size={18} />
          Checklist de Cumplimiento Técnico
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Libro de Registro de Ofertas (Excel/BD con envíos del Pitch Deck).",
            "Autocertificación de Inversionista Calificado firmada guardada.",
            "Disclaimer NCG 336 validado y visible en presentaciones.",
            "Filtro Web de Seguridad (Login/contraseña) si se usa portal.",
            "Pacto de Accionistas redactado con cláusula CMF."
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-black/20 rounded border border-white/5">
              <div className="mt-0.5 shrink-0 w-4 h-4 rounded border border-gray-600 bg-gray-800 flex items-center justify-center" />
              <span className="text-sm text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
