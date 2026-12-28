import React from 'react';
import { Mission } from '../types/game';
import expressoImg from '../assets/images/expresso-recife.jpg';
import palacioImg from '../assets/images/palacio-recife.jpg';
import upaImg from '../assets/images/upa-agreste.jpg';
import feiraImg from '../assets/images/feira-caruaru.jpg';
import escolaImg from '../assets/images/escola-sertao.jpg';
import ouvidoriaImg from '../assets/images/ouvidoria-petrolina.jpg';
import labDigitalImg from '../assets/images/lab-digital.jpg';
import olindaImg from '../assets/images/olinda-ladeiras.jpg';
import garanhunsImg from '../assets/images/garanhuns-flores.jpg';
import noronhaImg from '../assets/images/noronha-ilha.jpg';
import ipojucaImg from '../assets/images/ipojuca-porto.jpg';
import jaboataoImg from '../assets/images/jaboatao-praia.jpg';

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
  olinda: {
    src: olindaImg,
    alt: 'Ladeiras históricas do Alto da Sé em Olinda com casario colonial colorido e vista para o mar',
  },
  garanhuns: {
    src: garanhunsImg,
    alt: 'Praça florida e jardins da Cidade das Flores em Garanhuns, no Agreste Meridional de Pernambuco',
  },
  noronha: {
    src: noronhaImg,
    alt: 'Fernando de Noronha com o Morro Dois Irmãos, mar azul-turquesa e Vila dos Remédios ao sol',
  },
  ipojuca: {
    src: ipojucaImg,
    alt: 'Piscinas naturais de Porto de Galinhas em Ipojuca com jangadas coloridas e coqueirais',
  },
  'serra-talhada': {
    src: escolaImg,
    alt: 'Paisagem ensolarada do Sertão do Pajeú em Serra Talhada com caatinga e unidade regional',
  },
  jaboatao: {
    src: jaboataoImg,
    alt: 'Orla de Piedade e unidade regional de educação em Jaboatão dos Guararapes, Pernambuco',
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
