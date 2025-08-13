// (function($) {
//     var primeiraImagem = $('#slider-content .slider-img:first').index();
//     var ultimaImagem   = $('#slider-content .slider-img:last').index();
 
//     var imagemAtual    = primeiraImagem
//     var proximaImagem  = primeiraImagem + 1
//     var imagemAnterior = ultimaImagem
 
//     var sliderImages = $('.slider-img');
//     var sliderContent = $('#slider-content');
  
//     var larguraImagem = parseFloat(sliderImages.eq(0).css('width'));
  
//     /* INTERVALO */
    
//     setInterval(function(){
//          proximaImagem = imagemAtual == ultimaImagem ? primeiraImagem : imagemAtual + 1;
//          sliderContent.animate({ "left": -proximaImagem * larguraImagem });
//          imagemAtual = proximaImagem;
//          e.preventDefault();  
//      }, 3000);
     
//     $('#button-next').click(function() {
//         proximaImagem = imagemAtual == ultimaImagem ? primeiraImagem : imagemAtual + 1;
//         sliderContent.animate({ "left": -proximaImagem * larguraImagem });
//         imagemAtual = proximaImagem;
//         e.preventDefault();  
//     });
//     $('#button-prev').click(function() {
//         imagemAnterior = imagemAtual == primeiraImagem ? ultimaImagem : imagemAtual - 1;
//         sliderContent.animate({ "left": -imagemAnterior * larguraImagem });
//         imagemAtual = imagemAnterior;
//         e.preventDefault();  
//     });
     
//  })(jQuery);



$(function(){
    $('.fadein img:gt(0)').hide();
     setInterval(function(){
       $('.fadein :first-child').fadeOut()
          .next('img').fadeIn()
          .end().appendTo('.fadein');}, 
      3000);
});

$('#button-next').click(function() {
    proximaImagem = imagemAtual == ultimaImagem ? primeiraImagem : imagemAtual + 1;
    sliderContent.animate({ "left": -proximaImagem * larguraImagem });
    imagemAtual = proximaImagem;
    e.preventDefault();  
});
$('#button-prev').click(function() {
    imagemAnterior = imagemAtual == primeiraImagem ? ultimaImagem : imagemAtual - 1;
    sliderContent.animate({ "left": -imagemAnterior * larguraImagem });
    imagemAtual = imagemAnterior;
    e.preventDefault();  
});