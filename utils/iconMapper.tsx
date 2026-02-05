import React from 'react';
import { 
  Bone, 
  Brain, 
  Zap, 
  Activity, 
  Dna, 
  Microscope, 
  ShieldCheck, 
  Flame, 
  Atom, 
  Droplets,
  Layers,
  Scale,
  ScanFace,
  PersonStanding,
  BookOpen,
  FlaskConical,
  BicepsFlexed,
  Wind,
  Network,
  LucideProps
} from 'lucide-react';

export const getIconForObjective = (text: string): React.FC<LucideProps> => {
  const lowerText = text.toLowerCase();

  // Chemistry / Atomic
  if (lowerText.includes('atom') || lowerText.includes('electron') || lowerText.includes('proton') || lowerText.includes('ion') || lowerText.includes('ph')) return Atom;
  if (lowerText.includes('water') || lowerText.includes('fluid') || lowerText.includes('osmosis') || lowerText.includes('hydro')) return Droplets;
  if (lowerText.includes('chemical') || lowerText.includes('reaction') || lowerText.includes('enzyme') || lowerText.includes('acid') || lowerText.includes('base') || lowerText.includes('salt')) return FlaskConical;

  // Cells / Microscopic
  if (lowerText.includes('cell') || lowerText.includes('mitochondria') || lowerText.includes('organelle') || lowerText.includes('membrane')) return Microscope;
  if (lowerText.includes('dna') || lowerText.includes('rna') || lowerText.includes('genetic')) return Dna;
  if (lowerText.includes('tissue') || lowerText.includes('histology') || lowerText.includes('epithelium')) return Layers;
  if (lowerText.includes('diffusion') || lowerText.includes('transport')) return Wind;

  // Skeletal
  if (lowerText.includes('bone') || lowerText.includes('skeletal') || lowerText.includes('calcium') || lowerText.includes('joint') || lowerText.includes('osteo')) return Bone;

  // Muscular
  if (lowerText.includes('muscle') || lowerText.includes('contraction') || lowerText.includes('myosin') || lowerText.includes('actin')) return BicepsFlexed;

  // Nervous
  if (lowerText.includes('neuron') || lowerText.includes('nervous') || lowerText.includes('brain') || lowerText.includes('cerebral') || lowerText.includes('axon') || lowerText.includes('synapse') || lowerText.includes('neurotransmitter') || lowerText.includes('cns') || lowerText.includes('pns') || lowerText.includes('myelin')) return Brain;
  if (lowerText.includes('potential') || lowerText.includes('voltage') || lowerText.includes('electrical')) return Zap;
  if (lowerText.includes('reflex') || lowerText.includes('arc') || lowerText.includes('signal')) return Activity;

  // Integumentary / Skin
  if (lowerText.includes('skin') || lowerText.includes('integument') || lowerText.includes('burn') || lowerText.includes('subcutaneous')) return ShieldCheck;

  // Metabolic / General
  if (lowerText.includes('energy') || lowerText.includes('metabolism') || lowerText.includes('respiration') || lowerText.includes('glycolysis')) return Flame;
  if (lowerText.includes('homeostasis') || lowerText.includes('balance') || lowerText.includes('feedback')) return Scale;
  if (lowerText.includes('anatomic') || lowerText.includes('plane') || lowerText.includes('position')) return PersonStanding;
  if (lowerText.includes('organ') || lowerText.includes('system') || lowerText.includes('body')) return ScanFace;
  if (lowerText.includes('gland')) return Droplets;

  // Default
  return BookOpen;
};