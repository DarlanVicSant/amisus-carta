document.addEventListener('DOMContentLoaded', () => {
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const envelope = document.getElementById('envelope');
    const openBtn = document.getElementById('openBtn');
    const letterPaper = document.getElementById('letterPaper');
    const closeBtn = document.getElementById('closeBtn');
    const editBtn = document.getElementById('editBtn');
    const letterContent = document.getElementById('letterContent');

    // Abrir a carta
    openBtn.addEventListener('click', () => {
        envelope.classList.add('open');
        
        // Aguarda a animação da aba do envelope antes de mostrar o papel
        setTimeout(() => {
            envelopeWrapper.classList.add('hidden');
            letterPaper.classList.remove('hidden');
        }, 650);
    });

    // Fechar a carta e voltar para o envelope
    closeBtn.addEventListener('click', () => {
        letterPaper.classList.add('hidden');
        envelopeWrapper.classList.remove('hidden');
        
        // Fecha a aba do envelope novamente
        setTimeout(() => {
            envelope.classList.remove('open');
        }, 100);
    });

    // Alternar modo de edição do texto da carta
    let isEditing = false;
    editBtn.addEventListener('click', () => {
        isEditing = !isEditing;
        letterContent.setAttribute('contenteditable', isEditing);
        
        if (isEditing) {
            editBtn.textContent = '💾 Salvar Texto';
            letterContent.focus();
        } else {
            editBtn.textContent = '✏️ Editar Texto';
        }
    });
});