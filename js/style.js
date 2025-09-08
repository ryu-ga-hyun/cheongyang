const headerWrapper = document.querySelector('.header-wrapper')
const headerMenu = document.querySelector('.header-menu')

headerMenu.addEventListener('mouseenter', function () {
    headerWrapper.classList.add('on')
})
headerMenu.addEventListener('mouseleave', function () {
    headerWrapper.classList.remove('on')
})

// place > * 클릭했을 때 할일
// 내가 클릭한애 index 번호
// .map .inner > * hide()
// .map .inner > * eq(idx).show()


$(function(){
    $('.section2 .back .place > *').click(function(e){
        e.preventDefault()
        let idx = $(this).index()
        $('.map .inner > *').removeClass('on')
        $('.map .inner > *').eq(idx).addClass('on')

        $('.section2 .back .place > *').removeClass('on')
        $('.section2 .back .place > *').eq(idx).addClass('on')

        $('.section2 .item > *').addClass('on')
    })
    $('.section2 .back .place > *').eq(0).trigger('click')
})