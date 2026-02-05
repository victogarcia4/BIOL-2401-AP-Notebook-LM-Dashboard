export interface LearningObjective {
  id: string;
  objective: string;
  link: string;
  category?: string;
}

export interface ExamSection {
  id: string;
  title: string;
  objectives: LearningObjective[];
}

export const courseData: ExamSection[] = [
  {
    id: 'exam-1',
    title: 'Lecture Exam #1',
    objectives: [
      { id: '1-1', objective: 'Define the Terms Anatomy and Physiology', link: 'https://notebooklm.google.com/notebook/84cffcd5-537b-4794-95d4-d95d839ecf14?artifactId=a1125e2b-5a3b-46a6-a71c-a3432ca9c481&authuser=4' },
      { id: '1-2', objective: 'Describe the human body in anatomical position.', link: 'https://notebooklm.google.com/notebook/8f71c06b-0983-4e96-97e1-c0918ba84bbe?artifactId=9195e8c0-4fe7-48b9-8691-6a01915a7e8b' },
      { id: '1-3', objective: 'Define terms as they relate to homeostasis (setpoint, Variable, Receptor, etc.)', link: 'https://notebooklm.google.com/notebook/79545594-71a6-49dc-b3d2-a41d591ea17d?original_referer=https:%2F%2Fs.brightspace.com%23&pli=1' },
      { id: '1-4', objective: "The Body's Building Blocks: Tissues", link: 'https://notebooklm.google.com/notebook/e09be14d-6672-490e-ab96-dc997f510a62' },
      { id: '1-5', objective: 'Describe the charge, and relative location of electrons, protons, and neutrons in an atom', link: 'https://notebooklm.google.com/notebook/72d90eff-3833-4359-9e61-ac65063da50b' },
      { id: '1-6', objective: 'Define the terms salt, pH, acid, base, and buffer', link: 'https://notebooklm.google.com/notebook/b64f4cee-d8f2-4cd9-a808-984746372159' },
      { id: '1-7', objective: 'Describe the structure and function of the various cellular organelles.', link: 'https://notebooklm.google.com/notebook/9d16a88a-da59-4abc-9edd-e3ca601b82ac?authuser=1' },
      { id: '1-8', objective: 'Compare and contrast exocytosis, endocytosis, phagocytosis, and pinocytosis.', link: 'https://notebooklm.google.com/notebook/ff7c2984-873d-418a-89aa-84f9b309d9e9?authuser=0&original_referer=https:%2F%2Fd2l.lonestar.edu%23&pli=1' },
      { id: '1-9', objective: 'Distinguish among the terms atomic number, mass number, and atomic weight.', link: 'https://notebooklm.google.com/notebook/1c43eb87-dc74-45f9-8afd-59263b5a0fed' },
      { id: '1-10', objective: 'Compare and contrast simple diffusion across membranes and facilitated diffusion', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-11', objective: 'Describe the major functions of each organ system', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-12', objective: 'Compare and contrast ions, electrolytes, free radical, isotope and radioisotope', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-13', objective: 'Identify and define the anatomic planes in which a body might be viewed', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-14', objective: 'List the organ systems of the human body and their major components', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-15', objective: 'Describe the physiologically important properties of water', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-16', objective: 'Describe the major levels of organization in the human organism', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-17', objective: 'Identify and describe the abdominopelvic quadrants and regions.', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
      { id: '1-18', objective: 'Define homeostasis.', link: 'https://notebooklm.google.com/notebook/e0e87a0c-c24d-4ce4-af48-21babd0256e4' },
    ]
  },
  {
    id: 'exam-2',
    title: 'Lecture Exam #2',
    objectives: [
      { id: '2-1', objective: 'Distinguish aerobic vs anaerobic pathways of cellular respiration', link: 'https://notebooklm.google.com/notebook/808e9f73-fe21-4eb3-b8df-064da1176406?authuser=1' },
      { id: '2-2', objective: 'Describe how cells are organized into tissues', link: 'https://notebooklm.google.com/notebook/6c48c7b1-4fe2-4351-afbe-220b06681e67' },
      { id: '2-3', objective: 'Describe glycolysis, citric acid (Krebs) cycle & electron transport chain', link: 'https://notebooklm.google.com/notebook/12e846be-ab15-4a17-9b3c-f6c56daf3741' },
      { id: '2-4', objective: 'To distinguish among the types of burns and describe healing with each type.', link: 'https://notebooklm.google.com/notebook/6132a83a-e332-45a3-90c7-070e2db5da6b?authuser=4' },
      { id: '2-5', objective: 'Compare and contrast thin and thick skin location and function', link: 'https://notebooklm.google.com/notebook/e4498c7f-f408-492b-a7cc-8f8d31815dda' },
      { id: '2-6', objective: 'List the components of the Integumentary System', link: 'https://notebooklm.google.com/notebook/05910f16-d6e4-4d9b-bae0-7b05c6dc3696' },
      { id: '2-7', objective: 'Summarize the life-span changes in the integumentary system.', link: 'https://notebooklm.google.com/notebook/603491a4-cf72-4954-aad2-f94c5a00f003' },
      { id: '2-8', objective: 'Compare DNA and RNA', link: 'https://notebooklm.google.com/notebook/6aeea002-00a4-4a00-8416-a7104e5f31ab?authuser=2' },
      { id: '2-9', objective: 'List the four major tissue types in the body and indicate their locations and functions', link: 'https://notebooklm.google.com/notebook/7005f003-7665-4b1a-8ba3-67a6bb7b202f' },
      { id: '2-10', objective: 'Describe the effects of aging on tissue structure and functions', link: 'https://notebooklm.google.com/notebook/c8e31e79-bbf4-43bf-aa5a-246e62664dfc' },
      { id: '2-11', objective: 'Describe and locate each of the four types of membranes', link: 'https://notebooklm.google.com/notebook/ed86b578-f769-4be4-85b7-a9ad352d88ff?original_referer=https:%2F%2Fd2l.lonestar.edu%23&pli=1' },
      { id: '2-12', objective: 'Describe the characteristics and functions of nervous tissues', link: 'https://notebooklm.google.com/notebook/950e786b-6c14-4800-b46c-2c6cd65580c8' },
      { id: '2-13', objective: 'describe the general characteristics of connective tissue', link: 'https://notebooklm.google.com/notebook/848dd5cc-6ed9-457d-9593-04234a207545' },
      { id: '2-14', objective: 'Describe the general functions of the integument and subcutaneous layers', link: 'https://notebooklm.google.com/notebook/ca7e113b-4ac4-4b2f-b73a-9cd72a009057' },
      { id: '2-15', objective: 'Explanation how are glands are classified', link: 'https://notebooklm.google.com/notebook/13eb68e5-2d0c-4751-a89c-c2d6f0329a37' },
      { id: '2-16', objective: 'Name the types of epithelium and identify an organ in which each is found', link: 'https://notebooklm.google.com/notebook/c9e3a4a3-7dcd-4d30-9751-850e7ede0078?artifactId=a0ed4eac-97f3-4faa-82d1-66f55069efe4' },
      { id: '2-17', objective: 'Distinguish among the three types of muscle tissue', link: 'https://notebooklm.google.com/notebook/4ee4c8eb-6bc7-490a-8cd8-fffb55120265' },
      { id: '2-18', objective: 'Describe factors that can contribute to skin color.', link: 'https://notebooklm.google.com/notebook/5073ee70-7385-4ed4-865a-c0482a1bbe19?artifactId=3e2a7e85-4164-40c3-b8e5-93c330d81a9b' },
      { id: '2-19', objective: 'Enzymes: Metabolism, Regulation, and Function', link: 'https://notebooklm.google.com/notebook/f2595d14-6088-4170-93ae-c1f593eb07a0?artifactId=5fd21502-b145-49e6-808d-b05d27dd6404' },
      { id: '2-20', objective: 'Aerobic Cellular Respiration in Eukaryotes', link: 'https://notebooklm.google.com/notebook/508095dc-6929-4422-936b-431e04508f23' },
      { id: '2-21', objective: 'Describe the role of enzymes in metabolic reactions; "lock-and-key" model...', link: 'https://notebooklm.google.com/notebook/508095dc-6929-4422-936b-431e04508f23' },
    ]
  },
  {
    id: 'exam-3',
    title: 'Lecture Exam #3',
    objectives: [
      { id: '3-1', objective: 'Explain how the skeletal system participates in homeostasis of plasma calcium levels', link: 'https://notebooklm.google.com/notebook/4066f29e-c345-4142-9d73-360d5b514e3e' },
      { id: '3-2', objective: 'Describe the major functions of muscle tissue', link: 'https://notebooklm.google.com/notebook/4ebabe72-47b0-496c-9abf-b4fbeb9ce5cc?authuser=2' },
      { id: '3-3', objective: 'Identify and describe the major structural components of a typical synovial joint', link: 'https://notebooklm.google.com/notebook/a15a787d-a0aa-4165-b5a9-31626a48a48b' },
      { id: '3-4', objective: 'Explain the roles that specific bone cells play in the formation of bone tissue.', link: 'https://notebooklm.google.com/notebook/ad0c2a47-56ff-401c-bb42-790ebf332142' },
      { id: '3-5', objective: 'Identify the microscopic structure of compact bone and spongy bone.', link: 'https://notebooklm.google.com/notebook/12bff376-1e78-48e6-8cab-05ede9c615c0?original_referer=https:%2F%2Fd2l.lonestar.edu%23&pli=1' },
      { id: '3-6', objective: 'Given a factor (e.g., osteoarthritis), predict the changes...', link: 'https://notebooklm.google.com/notebook/dcb3a7fc-0155-439b-803d-db85b6ab08c7' },
      { id: '3-7', objective: 'List and describe the cellular and extracellular components of bone tissue', link: 'https://notebooklm.google.com/notebook/c4a2f5da-1b01-437d-a3d3-268a667541e6?original_referer=https:%2F%2Fd2l.lonestar.edu%23&pli=1' },
      { id: '3-8', objective: 'Compare and contrast interstitial and appositional growth', link: 'https://notebooklm.google.com/notebook/e58bca05-58e2-43ae-ba11-0abe22481887?authuser=2' },
      { id: '3-9', objective: 'Compare and contrast intramembranous and endochondral bone formation', link: 'https://notebooklm.google.com/notebook/1f117de7-8150-4a0b-97a6-b32d7acbbd59' },
      { id: '3-10', objective: 'Explain the relationship between anatomical and functional classification of joints', link: 'https://notebooklm.google.com/notebook/689db264-f3d2-4dd0-a47c-2e1228000187' },
      { id: '3-11', objective: 'Describe the anatomical classification of joints based on structure...', link: 'https://notebooklm.google.com/notebook/d15225ab-2d84-44a3-989c-96682df10b0a?artifactId=173f6df4-bc03-4cb1-8813-56f200b91d0d' },
      { id: '3-12', objective: 'Compare and contrast concentric and eccentric contraction.', link: 'https://notebooklm.google.com/notebook/a32b961c-889a-4dec-a5a1-75806e216017' },
      { id: '3-13', objective: 'Skeletal System Joints: Structure, Movement, and Examples', link: 'https://notebooklm.google.com/notebook/b162bbce-5c19-427e-baa9-9156e78f5640' },
      { id: '3-14', objective: 'Explain the roles of parathyroid hormone, calcitriol, and calcitonin...', link: 'https://notebooklm.google.com/notebook/fe428e4e-a001-4ef0-9821-b0597d6eec7e' },
      { id: '3-15', objective: 'Muscular Strength Recruitment', link: 'https://notebooklm.google.com/notebook/a5f54bce-115d-44ee-a982-da032dd0652b?artifactId=7467c2c9-0d4e-4920-bc3b-bb2688838aae' },
      { id: '3-16', objective: 'Skeletal System Anatomy and Development', link: 'https://notebooklm.google.com/notebook/913ae092-cbd2-4181-96f2-5db7de932478' },
      { id: '3-17', objective: 'Describe the bone repair and remodeling process...', link: 'https://notebooklm.google.com/notebook/aafba304-38c6-4a48-950b-cbaa5821b994' },
    ]
  },
  {
    id: 'exam-4',
    title: 'Lecture Exam #4',
    objectives: [
      { id: '4-1', objective: 'Describe the physiological basis of resting membrane potential...', link: 'https://notebooklm.google.com/notebook/75def274-61b9-43a2-af6d-343eda2661b8' },
      { id: '4-2', objective: 'Identify and describe the cerebral hemispheres and five lobes.', link: 'https://notebooklm.google.com/notebook/30072493-7f3c-4115-9371-75a784d35088' },
      { id: '4-3', objective: 'Describe CSF functions, production, flow, and reabsorption pathways.', link: 'https://notebooklm.google.com/notebook/310ef048-e845-497e-8354-ad642fd90263' },
      { id: '4-4', objective: 'Compare the ANS to the somatic nervous system...', link: 'https://notebooklm.google.com/notebook/e940801f-0b78-44a9-af65-74023b7a7e79' },
      { id: '4-5', objective: 'Identify and describe major components of a typical neuron', link: 'https://notebooklm.google.com/notebook/ab202ef6-a09b-48a5-9582-7c3d1d8f2c07' },
      { id: '4-6', objective: 'The Electrical Basis of Rapid Reaction: Action Potential', link: 'https://notebooklm.google.com/notebook/b7aff630-7a0b-4d2b-9b02-754c87e1b74f' },
      { id: '4-7', objective: 'Describe the process of action potential conduction along an axon.', link: 'https://notebooklm.google.com/notebook/268947a1-283b-4265-a133-123907316d36' },
      { id: '4-8', objective: 'Explain the role of myelin in saltatory conduction', link: 'https://notebooklm.google.com/notebook/8a33e3eb-d227-4fb0-8aea-0ec45e5f1538' },
      { id: '4-9', objective: 'Identify the meningeal layers and spaces...', link: 'https://notebooklm.google.com/notebook/c673a4e7-3be5-4f8a-ba54-89a3c3e184fe?artifactId=1d5ed38a-ac5e-451a-ad9f-a4b21fef7b58' },
      { id: '4-10', objective: 'Define EPSP and IPSP and interpret voltage time graphs', link: 'https://notebooklm.google.com/notebook/38a4a142-9f44-4564-8cf9-f28cb4c21d9f?original_referer=https://d2l.lonestar.edu#&pli=1' },
      { id: '4-11', objective: 'List most common excitatory and inhibitory neurotransmitters', link: 'https://notebooklm.google.com/notebook/8ed89857-0991-4263-9755-2e801fa8a615' },
      { id: '4-12', objective: 'Describe specific reflexes (e.g., stretch, tendon, withdrawal).', link: 'https://notebooklm.google.com/notebook/1d34ae93-f12a-45b8-aa91-e0a927063263' },
      { id: '4-13', objective: 'Describe structure and functions of medulla oblongata and pyramids', link: 'https://notebooklm.google.com/notebook/58be3774-d10a-4dcb-8b51-486704cd7499' },
      { id: '4-14', objective: 'Describe components of a reflex arc', link: 'https://notebooklm.google.com/notebook/c3d5619c-31e7-4c10-9682-edaeaf9a76b7' },
      { id: '4-15', objective: 'Define myelination; contrast CNS vs PNS myelination', link: 'https://notebooklm.google.com/notebook/55e5f2fb-a7cb-4dac-85b5-9de956830ec0?authuser=0&original_referer=https:%2F%2Fd2l.lonestar.edu%23&pli=1' },
    ]
  }
];