import { useMemo } from 'react';
import { TERMINOS_CLAVE } from '../data/terminosClave';
import type { TerminoClave } from '../data/terminosClave';
import type { DestinoSeccion } from '../data/relatosArticulados';
import { useNavegacion } from '../context/NavegacionContext';

interface TextoEnlazadoProps {
  texto: string;
  /** Evita autoenlaces a la sección en la que ya se encuentra el usuario */
  excluirSeccion?: DestinoSeccion;
  /** Evita autoenlace a la ficha de la persona actualmente abierta */
  excluirPersonaId?: string;
}

interface PatronCompilado {
  patron: string;
  termino: TerminoClave;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PATRONES_ORDENADOS: PatronCompilado[] = TERMINOS_CLAVE.flatMap((termino) =>
  termino.patrones.map((patron) => ({ patron, termino }))
).sort((a, b) => b.patron.length - a.patron.length);

const REGEX_GLOBAL = new RegExp(
  `(?<![\\p{L}\\p{N}])(${PATRONES_ORDENADOS.map((p) => escapeRegExp(p.patron)).join('|')})(?![\\p{L}\\p{N}])`,
  'gu'
);

const MAPA_PATRON = new Map<string, TerminoClave>(
  PATRONES_ORDENADOS.map((p) => [p.patron.toLowerCase(), p.termino])
);

export function TextoEnlazado({
  texto,
  excluirSeccion,
  excluirPersonaId,
}: TextoEnlazadoProps) {
  const nav = useNavegacion();

  const nodos = useMemo(() => {
    const resultado: Array<
      | { tipo: 'texto'; valor: string }
      | { tipo: 'enlace'; valor: string; termino: TerminoClave }
    > = [];
    const destinosUsados = new Set<string>();

    let ultimoIndice = 0;
    REGEX_GLOBAL.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = REGEX_GLOBAL.exec(texto)) !== null) {
      const encontrado = match[0];
      const inicio = match.index;
      const termino = MAPA_PATRON.get(encontrado.toLowerCase());

      if (!termino) continue;

      // Skip self-links
      if (excluirSeccion && termino.seccionDestino === excluirSeccion) {
        continue;
      }
      if (
        excluirPersonaId &&
        termino.destino.tipo === 'persona' &&
        termino.destino.personaId === excluirPersonaId
      ) {
        continue;
      }

      // Link each distinct destination at most once per paragraph for clean editorial reading
      if (destinosUsados.has(termino.id)) {
        continue;
      }

      if (inicio > ultimoIndice) {
        resultado.push({
          tipo: 'texto',
          valor: texto.slice(ultimoIndice, inicio),
        });
      }

      resultado.push({ tipo: 'enlace', valor: encontrado, termino });
      destinosUsados.add(termino.id);
      ultimoIndice = inicio + encontrado.length;
    }

    if (ultimoIndice < texto.length) {
      resultado.push({ tipo: 'texto', valor: texto.slice(ultimoIndice) });
    }

    return resultado;
  }, [texto, excluirSeccion, excluirPersonaId]);

  const activarDestino = (termino: TerminoClave) => {
    const d = termino.destino;
    if (d.tipo === 'persona') {
      nav.irAPersonaPorId(d.personaId);
    } else if (d.tipo === 'travesia') {
      nav.irATravesia(d.hitoId);
    } else if (d.tipo === 'zabbar') {
      nav.irACapituloZabbar(d.capituloId);
    } else if (d.tipo === 'seccion') {
      nav.irASeccion(d.seccion, d.ramaFiltro);
    }
  };

  return (
    <>
      {nodos.map((nodo, i) =>
        nodo.tipo === 'texto' ? (
          <span key={i}>{nodo.valor}</span>
        ) : (
          <button
            key={`${nodo.termino.id}-${i}`}
            type="button"
            onClick={() => activarDestino(nodo.termino)}
            title={nodo.termino.descripcion}
            className="inline font-inherit text-inherit underline decoration-dotted decoration-[#0F5F63]/55 underline-offset-[3px] hover:decoration-solid hover:text-[#0F5F63] hover:bg-[#0F5F63]/8 rounded-[2px] px-[1px] transition-colors cursor-pointer"
          >
            {nodo.valor}
          </button>
        )
      )}
    </>
  );
}
