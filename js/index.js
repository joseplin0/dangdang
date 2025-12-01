/*
* @Author: Lin
* @Date:   2017-03-11 15:54:45
* @Last Modified by:   Marte
* @Last Modified time: 2017-03-18 23:47:35
*/

$(function(){
    // 主页轮播大图 begin
    function Rollpic(){
        this.btn=$("#fucus_box .btnlist i");
        this.pic=$("#fucus_box .piclist li");
        this.smallPic=$(".banner_small .smallpiclist li");
        this.leftBtn=$("#fucus_box .left_btn");
        this.rightBtn=$("#fucus_box .right_btn");
        this.smallLeftBtn=$(".banner_small .left_btn");
        this.smallRgightBtn=$(".banner_small .right_btn");
        this.inx=0;
        this.timer=null;
        this.init();
    }
    Rollpic.prototype.init=function(){
        var that=this;
        // 图标按钮
        this.btn.on('mouseover',function(){
            that.inx=$(this).index();
            //console.log(that.inx)
            that.tab();
        })
        // 左按钮
        this.leftBtn.click(function(){
            if(that.inx<=0){
                that.inx=that.pic.length-1;
            }else{
                that.inx--;
            }
            that.tab();
        })
        this.smallLeftBtn.click(function(){
            that.leftBtn.click();
        })
        // 右按钮
        this.rightBtn.click(function(){
            if(that.inx>=that.pic.length-1){
                that.inx=0;
            }else{
                that.inx++;
            }
            that.tab();
        })

        this.smallRgightBtn.click(function(){
            that.rightBtn.click();
         })
        this.timer=setInterval(function(){
            that.rightBtn.click();
        },4000)
        $(window).on('scroll',function(){
            if($(this).scrollTop()>=1400){
                $('#aside_top').css('display','block');
            }
        })
        $("#fucus_box").hover(function(){
            that.leftBtn.animate({'left':0},200);
            that.rightBtn.animate({'right':0},200);
        },function(){
            that.leftBtn.animate({'left':-33},200);
            that.rightBtn.animate({'right':-33},200);
        })
        $(".banner_small").hover(function(){
            that.smallLeftBtn.animate({'left':0},200);
            that.smallRgightBtn.animate({'right':0},200);
        },function(){
            that.smallLeftBtn.animate({'left':-33},200);
            that.smallRgightBtn.animate({'right':-33},200);
        })
        $("#banner").hover(function(){
            clearInterval(that.timer)
        },function(){
            that.timer=setInterval(function(){
                that.rightBtn.click();
            },4000)
        })
    }
    Rollpic.prototype.tab=function(){
        this.btn.eq(this.inx).addClass('active').siblings().removeClass("active");
        this.pic.eq(this.inx).fadeIn().siblings().fadeOut();
        this.smallPic.eq((this.inx)%3).fadeIn().siblings().fadeOut();
    }
    new Rollpic();



    function Home(){
        this.init();
        this.scrollFloor();
        this.tab({//公告栏tab切换;
            title:$('.news_inform .inform_title li'),
            content:$('.news_inform .inform_content ul')
        })
        this.tab({//图书tab切换;
            title:$('#book').find('.dd_title').find('li'),
            content:$('.book_content')
        })
        this.tab({//图书排行榜tab切换;
            title:$('.rank_title li'),
            content:$('.rank_content').find('ul')
        })
        this.tab({//服装tab切换;
            title:$('#costume .tab li'),
            content:$('.costume_content .content_right_pic')
        })
        this.tab({//运动tab切换;
            title:$('#sports .tab li'),
            content:$('.sports_content .content_right_pic')
        })
        //console.log($('#book').find('.dd_title').find('li'))
        //console.log($('.book_content'))


    }
    Home.prototype.init=function(){


        method.setCartNum($('.cartnum'))
        //头部广告图关闭
        $('.ad_close').click(function(){
            $(this).parent().hide();
        })
        //分类
        var inx=0
        $('.list_hover li,.list_content').hover(function(){
            inx=$(this).index()
            $('.list_content ul').eq(inx).show();
            $('.list_content').show()
            $('.list_hover li').eq(inx).addClass('active');
        },function(){
            $('.list_content').eq(inx).hide();
            $('.list_hover li').eq(inx).removeClass('active');
            $('.list_content').hide()
        })

        //商品tab
        $('.news_shop .shop_title li').mouseover(function(){
            $(this).addClass('active').siblings().removeClass('active');
            $('.news_shop .shop_content li').eq($(this).index()).show().siblings().hide();
        })
        //厂商周效果
        $('.firm_item li a').hover(function(){
            $(this).stop(true).animate({
                left:-5
            },200)
        },function(){
            $(this).stop(true).animate({
                left:0
            },200)
        })
        //右侧边栏效果
        $('#aside_right .cart,.collect,.browse,.score,.back_top').hover(function(){
            $(this).addClass('active');
        },function(){
            $(this).removeClass('active');
        })
        $('.back_top').on('click',function(){
            $('html,body').stop(true).animate({
                scrollTop:0
            })
        })
        //图书榜效果;
        $('.book_rank .fine').on('mouseover',function(){
            $(this).css('display','none').siblings('.fine').css('display','block');
            $(this).next('.wide').css('display','block').siblings('.wide').css('display','none');
        })
    }
    Home.prototype.tab=function(obj){
        var hoverbox=obj.title;
        var hovercontent=obj.content;
        hoverbox.mouseover(function(){
            $(this).addClass('active').siblings().removeClass('active');
            hovercontent.eq($(this).index()).show().siblings().hide();
        })
    }

    Home.prototype.scrollFloor=function(){
        $(window).on('scroll',function(){
            //移动滚轮出现侧边栏
            var $scrollTop=$(this).scrollTop();
            if($scrollTop>300 && $scrollTop<$('#footer').offset().top){
                $('#aside_left').fadeIn();
            }else{
                $('#aside_left').fadeOut();
            }

            $('.scrollfloor').each(function(i){
                var $floortop=$('.scrollfloor').eq(i).offset().top-300;
                if($floortop<$scrollTop){
                    $('#aside_left li').eq(i).addClass('curent').siblings().removeClass('curent');
                }else{
                    $('#aside_left li').eq(i).removeClass('curent')
                }
            })
        })

        //每个按钮添加划入划出效果;
        $('#aside_left li').hover(function(){
            $(this).addClass('active');
        },function(){
             $(this).removeClass('active');
        })
        //每个按钮添加点击效果;
        $('#aside_left li').on('click',function(){
            var $floortop=$('.scrollfloor').eq($(this).index()).offset().top;
            $('body,html').stop(true).animate({
                scrollTop:$floortop
            })
        })
    }
    new Home();


    //懒加载;
    function Loading(){
        this.getdata={
        };
        this.getdata.seckill=function(inx){//加载秒杀活动;
            $.ajax({
                type:'get',
                url: 'php/seckilldata.php',
                success:function(data){
                    var arr=JSON.parse(data);
                    var str='';
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    $(arr).each(function(i){
                        var persent=arr[i].num.replace(/[^0-9]/ig,'')+'%'
                        str='<a class="pic" href="javascript:;"><img src="'+arr[i].src+'" alt="" /></a><div class="line"><p style="width:'+persent+';"><span>'+arr[i].num+'</span></p></div><h3 class="title"><a href=""> '+arr[i].title+'</a></h3><div class="price">秒杀价￥<span>'+arr[i].price+'</span><del>'+arr[i].priceold+'</del></div>';
                        $('#seckill .content .info').eq(i).html(str);
                    })
                }
            })
        }
        this.getdata.goods=function(inx){//当当优品;
            $.ajax({
                type:'post',
                data:{
                    id:'3208540',
                    name:'goods'
                },
                url:'php/curl.php',
                success:function(data){
                    var goods=data.goods;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var goodsImg=$(goods).find('.dd_brand_content img');
                    $('#goods .goods_content img').each(function(i){
                        $('#goods img')[i].src=goodsImg[i].src;
                    })
                }
            })
        }
        this.getdata.vshopping=function(inx){//加载尾品汇；
            $.ajax({
                type:'post',
                data:{
                    id:'3208536',
                    name:'vshopping'
                },
                url:'php/curl.php',
                success:function(data){
                    var vshopping=data.vshopping;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var vshopImg=$(vshopping).find('.v_content_right img');
                    $('.v_content_r img').each(function(i){
                        $('.v_content_r img')[i].src=vshopImg[i].src;
                    })
                        /*str='<ul>';
                        for(var i=0;i<vshopImg.length;i++){
                            str+='<li><a href="javascript:;"><img src='+vshopImg[i].src+' alt="" /></a></li>';
                        }
                        str+='</ul>';
                    $('.v_content_r').html(str);*/
                    //fn&&fn();
                }
            })
        }
        this.getdata.book=function(inx){//图书
            $.ajax({
                type:'post',
                data:{
                    id:'3208542',
                    name:'book'
                },
                url:'php/curl.php',
                success:function(data){
                    var book=data.book;
                    //console.log(book)
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var bookImg=$(book).find('.content  img');
                    var bookname=$(book).find('.content .name a')
                    var bookprice=$(book).find('.content .price .rob');
                    $('.book_box img').each(function(i){
                        $('.book_box img')[i].src=bookImg[i].src;
                        $('.book_box h3 a').eq(i).html(bookname.eq(i).html())
                        $('.book_box p').eq(i).html(bookprice.eq(i).html())
                    })
                }
            })

            $.ajax({
                type:'get',
                url:'php/shopdata.php',
                success:function(data){
                    var d=JSON.parse(data);
                    $('.rank_content').find('li').each(function(i){
                        $('.rank_content').find('.fine').find('a').eq(i).html(d[i].title);
                        //$('.rank_content').find('.fine').find('a').eq(i).attr('href','detail.html?shopid='+d[i].shopid)
                        //$('.rank_content').find('.wide').find('a').eq(i).attr('href','detail.html?shopid='+d[i].shopid)
                        $('.rank_content').find('.wide').find('a').not('.img').eq(i).html(d[i].title);
                        //排行榜文字链接
                        $('.rank_content').find('.wide').find('a').not('.img').eq(i).attr({
                            'href':'detail.html?shopid='+d[i].shopid,
                            'target':"_blank"
                        })
                        //图片链接地址
                        $('.rank_content').find('.wide').find('.img').eq(i).attr({
                            'href':'detail.html?shopid='+d[i].shopid,
                            'target':"_blank"
                        })

                    })
                    $('.rank_content').find('.wide').find('img').each(function(i){
                        //console.log($(this))
                        $(this).attr('src',d[i].src);
                    })
                }
            })
        }
        this.getdata.costume=function(inx){//服装
            $.ajax({
                type:'post',
                data:{
                    id:'3201755',
                    name:'costume'
                },
                url:'php/curl.php',
                success:function(data){
                    var costume=data.costume;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var costumeImg=$(costume).find('.con').find('img');
                    //第一页图片
                    costumeImg.each(function(i){
                        $('#costume .costume_content img')[i].src=costumeImg[i].src;
                    })
                    var imgarr=[]
                    //第二页到第四页图片
                    $(costume).find('.content').not(':first').each(function(i){
                        var txt=$(this).find('textarea').val();
                        imgarr[i]=$('<div>').html(txt).find('img');
                        imgarr[i].each(function(j){
                            $('#costume .content_right_pic').not(':first').eq(i).find('img')[j].src=imgarr[i][j].src;
                        })
                    })
                    //fn&&fn();
                }
            })
        }
        this.getdata.sports=function(inx){//运动
            $.ajax({
                type:'post',
                data:{
                    id:'3208544',
                    name:'sports'
                },
                url:'php/curl.php',
                success:function(data){
                    var sports=data.sports;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var sportsImg=$(sports).find('.con').find('img');
                    sportsImg.each(function(i){
                        $('#sports img')[i].src=sportsImg[i].src;
                    })
                    var imgarr=[]
                    //第二页到第四页图片
                    $(sports).find('.content').not(':first').each(function(i){
                        var txt=$(this).find('textarea').val();
                        imgarr[i]=$('<div>').html(txt).find('img');
                        imgarr[i].each(function(j){
                            $('#sports .content_right_pic').not(':first').eq(i).find('img')[j].src=imgarr[i][j].src;
                        })
                    })
                    //fn&&fn();
                }
            })
        }
        this.getdata.baby=function(inx){//孕婴童;
            $.ajax({
                type:'post',
                data:{
                    id:'3208549',
                    name:'baby'
                },
                url:'php/curl.php',
                success:function(data){
                    var baby=data.baby;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    //console.log(baby)
                    var babyImg=$(baby).find('.con  img');
                    //console.log(babyImg)
                    $('#baby .goods_content img').each(function(i){
                        $('#baby img')[i].src=babyImg[i].src;
                    })
                }
            })
        }
        this.getdata.store=function(inx){//当当日用百货
            $.ajax({
                type:'post',
                data:{
                    id:'4056726',
                    name:'store'
                },
                url:'php/curl.php',
                success:function(data){
                    var store=data.store;
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    var storeImg=$(store).find('.con  img');
                    //console.log(storeImg)
                    $('#store .goods_content img').each(function(i){
                        $('#store img')[i].src=storeImg[i].src;
                    })
                    //fn&&fn();

                }
            })
        }
        this.getdata.guesslike=function(inx){//猜你喜欢数据
            $.ajax({
                type:'get',
                url: 'php/shopdata.php',
                success:function(data){
                    var arr=JSON.parse(data);
                    var str='';
                    //console.log(arr)
                    $('.loading').eq(inx).addClass('loaded');
                    $('.gif').eq(inx).css('display','none');
                    $(arr).each(function(i){
                        //console.log(arr[i]);
                        str+='<li><a target="_blank" href="detail.html?shopid='+arr[i].shopid+'"><img src="'+arr[i].src+'" width="190" alt=""  /></a><h3 class="title"><a target="_blank" href="detail.html?shopid='+arr[i].shopid+'">'+arr[i].title+'</a></h3><span class="price">'+arr[i].price+'</span></li>';

                    })
                    $('#guesslike .like_content ul').html(str);
                }
            })
        }
        this.init()
    }
    Loading.prototype.init=function(box){
        var oBox=$('.loading')
        var that=this;
        var bstop=[];
        for(var i=0;i<oBox.size();i++){//添加开关
            oBox.eq(i).attr('inx',i);
            bstop[i]=true;
        }
        //$(window).scrollTop+box.height()>=box.offset().top>=$(window).scrollTop;
        $(window).on('scroll load',function(){//滚轮事件
            var mintop=$(window).scrollTop()+$(window).height();
            oBox.each(function(i){//循环每个盒子,获取top值;
                var maxtop=oBox.eq(i).offset().top+oBox.height();
                if(oBox.eq(i).offset().top<=mintop && $(window).scrollTop()<=maxtop){
                    var id=oBox.eq(i).parent().attr('id');//获取id，即函数名;
                    if(bstop[i]){
                        that.getdata[id](i);//当进入屏幕时，执行相应的函数;
                        bstop[i]=false;//只获取一次数据
                    }
                }
            })
        })
    }
    new Loading();
})