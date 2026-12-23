import React from 'react';
import { Mission } from '../types/game';
import expressoImg from '../assets/images/expresso-recife.jpg';
import palacioImg from '../assets/images/palacio-recife.jpg';
import upaImg from '../assets/images/upa-agreste.jpg';
import feiraImg from '../assets/images/feira-caruaru.jpg';
import escolaImg from '../assets/images/escola-sertao.jpg';
import ouvidoriaImg from '../assets/images/ouvidoria-petrolina.jpg';
import labDigitalImg from '../assets/images/lab-digital.jpg';

interface SceneArtworkProps {
  theme: Mission['sceneTheme'];
  compact?: boolean;
}

const SCENE_MAP: Record<Mission['sceneTheme'], { src: string; alt: string }> = {
  expresso: {
    src: expressoImg,
    alt: 'Recife Antigo ensolarado com casario colorido, coqueiros e fachada moderna do Expresso Cidadão',
  },
  palacio: {
    src: palacioImg,
    alt: 'Palácio do Campo das Princesas às margens do Rio Capibaribe no Recife, com palmeiras imperiais e céu azul',
  },
  upa: {
    src: upaImg,
    alt: 'Unidade de Pronto Atendimento (UPA) moderna e acolhedora no Agreste de Pernambuco com colinas verdes ao fundo',
  },
  feira: {
    src: feiraImg,
    alt: 'Feira de Caruaru vibrante com barracas de artesanato em barro, bandeirinhas coloridas e sol do Agreste',
  },
  escola: {
    src: escolaImg,
    alt: 'Escola Estadual acolhedora em Petrolina no Sertão de Pernambuco, com pátio arborizado e mandacarus',
  },
  ouvidoria: {
    src: ouvidoriaImg,
    alt: 'Orla do Rio São Francisco em Petrolina ao entardecer com a ponte ao fundo e coqueiros',
  },
  'lai-lab': {
    src: labDigitalImg,
    alt: 'Laboratório digital de transparência e segurança da informação com vista para o litoral de Pernambuco',
  },
  'golpe-lab': {
    src: labDigitalImg,
    alt: 'Laboratório digital de proteção contra golpes online com escudo azul luminoso e vista de Pernambuco',
  },
};

export const SceneArtwork: React.FC<SceneArtworkProps> = ({ theme, compact = false }) => {
  const artwork = SCENE_MAP[theme] ?? SCENE_MAP.expresso;

  return (
    <img
      src={artwork.src}
      alt={artwork.alt}
      className="scene-photo"
      loading={compact ? 'lazy' : 'eager'}
    />
  );
};
