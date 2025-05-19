import React from 'react';

type Props = {
  animal: any;
  onClose: () => void;
};

const AnimalModal: React.FC<Props> = ({ animal, onClose }) => {
  if (!animal) return null;

  // Previne que o clique fora do modal o feche
  const handleClickInside = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center" 
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} 
      onClick={onClose}
    >
      <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg" onClick={handleClickInside}>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800 float-right">✕</button>
        <h2 className="text-xl font-bold mb-2">{animal.nome}</h2>
        
        {/* Verifica se há fotos antes de exibir a imagem */}
        {animal.fotografias && animal.fotografias.length > 0 ? (
          <img src={animal.fotografias[0]} alt={animal.nome} className="w-full rounded mb-4" />
        ) : (
          <p className="text-center text-gray-500">Sem fotos disponíveis</p>
        )}

        <p><strong>Espécie:</strong> {animal.especie}</p>
        <p><strong>Raça:</strong> {animal.raca || 'Não informado'}</p>
        <p><strong>Gênero:</strong> {animal.genero || 'Não informado'}</p>
        <p><strong>Cor:</strong> {animal.cor || 'Não informado'}</p>
        <p><strong>Cor dos olhos:</strong> {animal.corDosOlhos || 'Não informado'}</p>
        <p><strong>Porte:</strong> {animal.porte || 'Não informado'}</p>
        <p><strong>Descrição:</strong> {animal.descricao || 'Não informada'}</p>
        <p><strong>Idade:</strong> {animal.idade || 'Não informada'}</p>
        <p><strong>Data de Desaparecimento:</strong> {animal.dataDesaparecimento ? new Date(animal.dataDesaparecimento).toLocaleDateString("pt-BR") : 'Não informada'}</p>
        <p><strong>Local do Desaparecimento:</strong> {animal.localDesaparecimento || 'Não informado'}</p>
        <p><strong>Ponto de Referência:</strong> {animal.pontoDeReferencia || 'Não informado'}</p>
        <p><strong>Contato:</strong> {animal.contato.telefone || 'Não informado'}</p>
      </div>
    </div>
  );
};

export default AnimalModal;
