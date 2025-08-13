/**************************
 faq
 **************************/
$('#faq ul li .question').click(function () {
    $(this).find('.more').toggleClass('collapsed');
    $(this).parent().toggleClass('active');
});



/**************************
 slider
 **************************/
var slideshowDuration = 4000;
var slideshow=$('#slideshow');
function slideshowSwitch(slideshow,index,auto){
  if(slideshow.data('wait')) return;
  var slides = slideshow.find('.slide');
  var pages = slideshow.find('.pagination');
  var activeSlide = slides.filter('.is-active');
  var activeSlideImage = activeSlide.find('.image-container');
  var newSlide = slides.eq(index);
  var newSlideImage = newSlide.find('.image-container');
  var newSlideContent = newSlide.find('.slide-content');
  var newSlideElements=newSlide.find('.caption > *');
  if(newSlide.is(activeSlide))return;
  newSlide.addClass('is-new');
  var timeout=slideshow.data('timeout');
  clearTimeout(timeout);
  slideshow.data('wait',true);
  var transition=slideshow.attr('data-transition');
  if(transition=='fade'){
    newSlide.css({
      display:'block',
      zIndex:2
    });
    newSlideImage.css({
      opacity:0
    });
    TweenMax.to(newSlideImage,1,{
      alpha:1,
      onComplete:function(){
        newSlide.addClass('is-active').removeClass('is-new');
        activeSlide.removeClass('is-active');
        newSlide.css({display:'',zIndex:''});
        newSlideImage.css({opacity:''});
        slideshow.find('.pagination').trigger('check');
        slideshow.data('wait',false);
        if(auto){
          timeout=setTimeout(function(){
            slideshowNext(slideshow,false,true);
          },slideshowDuration);
          slideshow.data('timeout',timeout);}}});
  } else {
    if(newSlide.index()>activeSlide.index()){
      var newSlideRight=0;
      var newSlideLeft='auto';
      var newSlideImageRight=-slideshow.width()/8;
      var newSlideImageLeft='auto';
      var newSlideImageToRight=0;
      var newSlideImageToLeft='auto';
      var newSlideContentLeft='auto';
      var newSlideContentRight=0;
      var activeSlideImageLeft=-slideshow.width()/4;
    } else {
      var newSlideRight='';
      var newSlideLeft=0;
      var newSlideImageRight='auto';
      var newSlideImageLeft=-slideshow.width()/8;
      var newSlideImageToRight='';
      var newSlideImageToLeft=0;
      var newSlideContentLeft=0;
      var newSlideContentRight='auto';
      var activeSlideImageLeft=slideshow.width()/4;
    }
    newSlide.css({
      display:'block',
      width:0,
      right:newSlideRight,
      left:newSlideLeft
      ,zIndex:2
    });
    newSlideImage.css({
      width:slideshow.width(),
      right:newSlideImageRight,
      left:newSlideImageLeft
    });
    newSlideContent.css({
      width:slideshow.width(),
      left:newSlideContentLeft,
      right:newSlideContentRight
    });
    activeSlideImage.css({
      left:0
    });
    TweenMax.set(newSlideElements,{y:40,force3D:true});
    TweenMax.to(activeSlideImage,1,{
      left:activeSlideImageLeft,
      ease:Power3.easeInOut
    });
    TweenMax.to(newSlide,1,{
      width:slideshow.width(),
      ease:Power3.easeInOut
    });
    TweenMax.to(newSlideImage,1,{
      right:newSlideImageToRight,
      left:newSlideImageToLeft,
      ease:Power3.easeInOut
    });
    TweenMax.staggerFromTo(newSlideElements,0.6,{alpha:0,y:40},{alpha:1,y:0,ease:Power3.easeOut,force3D:true,delay:0.6},0.1,function(){
      newSlide.addClass('is-active').removeClass('is-new');
      activeSlide.removeClass('is-active');
      newSlide.css({
        display:'',
        width:'',
        left:'',
        zIndex:''
      });
      newSlideImage.css({
        width:'',
        right:'',
        left:''
      });
      newSlideContent.css({
        width:'',
        left:''
      });
      newSlideElements.css({
        opacity:'',
        transform:''
      });
      activeSlideImage.css({
        left:''
      });
      slideshow.find('.pagination').trigger('check');
      slideshow.data('wait',false);
      if(auto){
        timeout=setTimeout(function(){
          slideshowNext(slideshow,false,true);
        },slideshowDuration);
        slideshow.data('timeout',timeout);
      }
    });
  }
}
function slideshowNext(slideshow,previous,auto){
  var slides=slideshow.find('.slide');
  var activeSlide=slides.filter('.is-active');
  var newSlide=null;
  if(previous){
    newSlide=activeSlide.prev('.slide');
    if(newSlide.length === 0) {
      newSlide=slides.last();
    }
  } else {
    newSlide=activeSlide.next('.slide');
    if(newSlide.length==0)
      newSlide=slides.filter('.slide').first();
  }
  slideshowSwitch(slideshow,newSlide.index(),auto);
}
function homeSlideshowParallax(){
  var scrollTop=$(window).scrollTop();
  if(scrollTop>windowHeight) return;
  var inner=slideshow.find('.slideshow-inner');
  var newHeight=windowHeight-(scrollTop/2);
  var newTop=scrollTop*0.8;
  inner.css({
    transform:'translateY('+newTop+'px)',height:newHeight
  });
}
$(document).ready(function() {
 $('.slide').addClass('is-loaded');
 $('#slideshow .arrows .arrow').on('click',function(){
  slideshowNext($(this).closest('#slideshow'),$(this).hasClass('prev'));
});
 $('#slideshow .pagination .page').on('click',function(){
  slideshowSwitch($(this).closest('#slideshow'),$(this).index());
});
 $('#slideshow .pagination').on('check',function(){
  var slideshow=$(this).closest('#slideshow');
  var pages=$(this).find('.page');
  var index=slideshow.find('.slides .is-active').index();
  pages.removeClass('is-active');
  pages.eq(index).addClass('is-active');
});
/* Lazyloading
$('.slideshow').each(function(){
  var slideshow=$(this);
  var images=slideshow.find('.image').not('.is-loaded');
  images.on('loaded',function(){
    var image=$(this);
    var slide=image.closest('.slide');
    slide.addClass('is-loaded');
  });
*/
var timeout=setTimeout(function(){
  slideshowNext(slideshow,false,true);
},slideshowDuration);
slideshow.data('timeout',timeout);
});
if($('#slideshow').length > 1) {
  $(window).on('scroll',homeSlideshowParallax);
}



/**************************
 slider
 **************************/
var $slider = $('.slider');
var $slickTrack = $('.slick-track');
var $slickCurrent = $('.slick-current');
var slideDuration = 900;
//RESET ANIMATIONS
// On init slide change
$slider.on('init', function(slick) {
    TweenMax.to($('.slick-track'), 0.9, {
        marginLeft: 0
    });
    TweenMax.to($('.slick-active'), 0.9, {
        x: 0,
        zIndex: 2
    });
});
// On before slide change
$slider.on('beforeChange', function(event, slick, currentSlide, nextSlide) {
    TweenMax.to($('.slick-track'), 0.9, {
        marginLeft: 0
    });
    TweenMax.to($('.slick-active'), 0.9, {
        x: 0
    });
});
// On after slide change
$slider.on('afterChange', function(event, slick, currentSlide) {
    TweenMax.to($('.slick-track'), 0.9, {
        marginLeft: 0
    });
    $('.slick-slide').css('z-index', '1');
    TweenMax.to($('.slick-active'), 0.9, {
        x: 0,
        zIndex: 2
    });
});
//SLICK INIT
$slider.slick({
    speed: slideDuration,
    dots: true,
    waitForAnimate: true,
    useTransform: false,
    cssEase: 'cubic-bezier(0.455, 0.030, 0.130, 1.000)'
});
//PREV
$('.slick-prev').on('mouseenter', function() {
    TweenMax.to($('.slick-track'), 0.4, {
        marginLeft: "180px",
        ease: Quad.easeOut
    });
    TweenMax.to($('.slick-current'), 0.4, {
        x: -100,
        ease: Quad.easeOut
    });
});
$('.slick-prev').on('mouseleave', function() {
    TweenMax.to($('.slick-track'), 0.4, {
        marginLeft: 0,
        ease: Sine.easeInOut
    });
    TweenMax.to($('.slick-current'), 0.4, {
        x: 0,
        ease: Sine.easeInOut
    });
});
//NEXT
$('.slick-next').on('mouseenter', function() {
    TweenMax.to($('.slick-track'), 0.4, {
        marginLeft: "-180px",
        ease: Quad.easeOut
    });
    TweenMax.to($('.slick-current'), 0.4, {
        x: 100,
        ease: Quad.easeOut
    });
});
$('.slick-next').on('mouseleave', function() {
    TweenMax.to($('.slick-track'), 0.4, {
        marginLeft: 0,
        ease: Quad.easeInOut
    });
    TweenMax.to($('.slick-current'), 0.4, {
        x: 0,
        ease: Quad.easeInOut
    });
});



/* TABS */

function openCity(evt, cityName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }
  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}

// Get the element with id="defaultOpen" and click on it
document.getElementById("defaultOpen").click();


/**************************************
 form
 **************************************/
// tabbed content
$(".tab_content").hide();
$(".tab_content:first").show();
/* if in tab mode */
$("ul.tabs li").click(function() {
    $(".tab_content").hide();
    var activeTab = $(this).attr("rel");
    $("#" + activeTab).fadeIn();
    $("ul.tabs li").removeClass("active");
    $(this).addClass("active");
    $(".tab_drawer_heading").removeClass("d_active");
    $(".tab_drawer_heading[rel^='" + activeTab + "']").addClass("d_active");
});
/* if in drawer mode */
$(".tab_drawer_heading").click(function() {
    $(".tab_content").hide();
    var d_activeTab = $(this).attr("rel");
    $("#" + d_activeTab).fadeIn();
    $(".tab_drawer_heading").removeClass("d_active");
    $(this).addClass("d_active");
    $("ul.tabs li").removeClass("active");
    $("ul.tabs li[rel^='" + d_activeTab + "']").addClass("active");
});
/* Extra class "tab_last" 
       to add border to right side
       of last tab */
$('ul.tabs li').last().addClass("tab_last");

var contato_nome;
var contato_email;
var contato_telefone;
var contato_mensagem;
function update() {
    document.getElementById('contact_form').href = 'mailto:comercial@fluvimar.com.br?subject=Contato | Fluvimar Barcos e Lanchas&body=Olá, meu nome é ' + contato_nome + '.%0D%0AEntre em contato comigo através do meu email ' + contato_email + ' ou meu telefone ' + contato_telefone + '. Quero tirar algumas duvidas sobre ' + contato_mensagem + '. %0D%0AAguardo retorno!%0D%0A';
}

var grupo_nome;
var grupo_email;
var grupo_telefone;
var grupo_mensagem;
function update() {
    document.getElementById('grupo_form').href = 'mailto:comercial@fluvimar.com.br?subject=Grupo de Amigos | Fluvimar Barcos e Lanchas&body=Olá, meu nome é ' + grupo_nome + '.%0D%0AEntre em contato comigo através do meu email ' + grupo_email + ' ou meu telefone ' + grupo_telefone + '. Quero tirar algumas duvidas sobre ' + grupo_mensagem + '. %0D%0AAguardo retorno!%0D%0A';
}

$("#button").click(function() {
  $('html, body').animate({
    scrollTop: $("#anchor").offset().top
    
  }, 2000);
});

$("#button").click(function() {
  $('html, body').animate({
    scrollTop: $("#anchor2").offset().top
    
  }, 2000);
});