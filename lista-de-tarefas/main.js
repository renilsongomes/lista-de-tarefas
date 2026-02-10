$(document).ready(function(){
$(document).on('click', '.tarefa-links',function() {
$(this).toggleClass('efeito')
        .siblings().removeClass('efeito');//aplica o efeito
        });

    $('form').on('submit',function(e){
    e.preventDefault();//ele previne o comportamento padrão do formulario 
    // que atualiza a página quando ele é submetido
        const novaTarefa = $('#novaTarefa').val();
    const novoItem =  $('<li style="display:none"></li>');
    /* $(`<h2>${novaTarefa}</h2>`).appendTo(novoItem);//dessa maneira criamos um elemento no jquery
        /*o appendTo ele pega o elemento($(`<img src="${enderecoDaNovaImagem}"/>)e
        insere ele na abertura e no fechamento dele) */
        $(`
                <div  id="trClick1" class="tarefa-links" >
                <li>
                    <h2 >${novaTarefa}</h2>
                </li>
            </div>
        `).appendTo(novoItem);
        $(novoItem).fadeIn(1000);
        $(novoItem).appendTo('ul');
})/*
/*todo essa jogada que fizemos no js por meio do dquery é para podermos ter a opção
de jogar imagens novas dentro da nossa galeria que criamos */
})