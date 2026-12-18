import { createContext, useContext } from 'react';
import type { RamaId } from '../data/genealogia';
import type { DestinoSeccion } from '../data/relatosArticulados';

export interface NavegacionContextValue {
  irASeccion: (seccion: DestinoSeccion, ramaFiltro?: RamaId) => void;
  irATravesia: (hitoId: string) => void;
  irAPersonaPorId: (personaId: string) => void;
  irACapituloZabbar: (capituloId?: string) => void;
  reproducirAudioDeRama: (rama: RamaId | 'todas') => void;
}

const noop = () => {};

export const NavegacionContext = createContext<NavegacionContextValue>({
  irASeccion: noop,
  irATravesia: noop,
  irAPersonaPorId: noop,
  irACapituloZabbar: noop,
  reproducirAudioDeRama: noop,
});

export function useNavegacion() {
  return useContext(NavegacionContext);
}
