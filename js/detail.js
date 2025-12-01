/*
 * @Author: Marte
 * @Date:   2017-03-12 21:40:35
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-17 10:41:38
 */
$(function() {
    function Detail() {
        this.bigmirror();
        this.init();
        this.getShopData();
        this.idarr=[];
        this.numarr=[];
    }
    Detail.prototype.init = function(argument) {
        var that = this;





        //点击加入购物车按钮(详情页页面)
        $('.addcart_btn').on('click', function() {
            var shopid = $(this).attr('shopid');
            that.changeTostring();
            if ($.inArray(shopid, that.idarr) != -1) { //商品存在，数量增加;
                var num = parseInt($('.buy_num').find('input').val());
                var cookienum = parseInt(that.numarr[that.idarr.indexOf(shopid)]);
                //console.log(typeof cookienum)
                num = num + cookienum;
                that.numarr[that.idarr.indexOf(shopid)] = num; //将增加后的商品添加到与id的对应的位置\
                //console[]
                method.addCookie('shopnum', that.numarr, 7);
            } else { //商品不存在,创建
                that.idarr.push(shopid);
                method.addCookie('shopid', that.idarr.toString(), 7);
                that.numarr.push(1)
                method.addCookie('shopnum', that.numarr, 7);
                method.setCartNum($('.cartnum'));
            }
            location.href='cart.html';
        })

        //数量增加
        method.setCartNum($('.cartnum'));
        $('.add_btn').on('click', function() {
            var $count = $('.buy_num').find('input').val();
            $count++;
            if ($count >= 99) {
                $count = 99;
            }
            $('.buy_num').find('input').val($count);
            method.setCartNum($('.cartnum'))
        });
        //数量减少
        $('.cut_btn').on('click', function() {
            var $count = $('.buy_num').find('input').val();
            $count--;
            if ($count <= 1) {
                $count = 1;
            }
            $('.buy_num').find('input').val($count);
            method.setCartNum($('.cartnum'))
        });

        //数量框改变
        $('.buy_num input').on('blur', function() {
            var reg = /^\d+$/g; //只能输入数字
            var value = $(this).val();
            if (reg.test(value)) {
                if (value >= 99) {
                    $(this).val(99);
                } else if (value <= 1) {
                    $(this).val(1);
                } else {
                    $(this).val(value);
                }
            } else {
                $(this).val(1);
            }
            method.setCartNum($('.cartnum'))
        });
    }
    Detail.prototype.changeTostring = function() {
        if (method.getCookie('shopid')) {
            this.idarr = method.getCookie('shopid').split(',');
        } else {
            this.idarr = [];
        }
        if (method.getCookie('shopnum')) {
            this.numarr = method.getCookie('shopnum').split(',');
        } else {
            this.numarr = [];
        }
    }

    Detail.prototype.bigmirror = function() {
        var bigmirror = $('#bigmirror');
        var pic = $('.pic_normal');
        var picimg = pic.children('img');
        var piclist = $('.pic_small li');
        var picLarge = $('.pic_large');
        var picLargeImg = picLarge.children('img');
        var inx = 0;
        piclist.on('mouseover', function() {
            inx = $(this).index();
            picLargeImg[0].src = picimg[0].src = piclist.children('img')[inx].src;
        })
        var scale = pic.width() / bigmirror.width();
        pic.hover(function() { //鼠标移入
            bigmirror.show();
            picLarge.show();
            $(document).mousemove(function(ev) {
                var disx = ev.pageX - pic.offset().left - 80;
                var disy = ev.pageY - pic.offset().top - 80;
                if (disx <= 0) {
                    disx = 0;
                } else if (disx >= 160) {
                    disx = 160;
                }
                if (disy <= 0) {
                    disy = 0;
                } else if (disy >= 160) {
                    disy = 160;
                }
                bigmirror.css({ //放大镜移动
                    'left': disx,
                    'top': disy
                })
                picLargeImg.css({
                    'left': -disx * scale,
                    'top': -disy * scale
                });
            })
        }, function() { //鼠标移除;
            $('.bigmirror').hide();
            $('.pic_large').hide();
        })
    }
    //根据id读取商品数据;
    Detail.prototype.getShopData=function(){
        var shop=1;
        if(location.href.replace(/[^0-9]/g,'')!=NaN && location.href.replace(/[^0-9]/g,'')!=''){
            shop=parseInt(location.href.replace(/[^0-9]/g,''));
        }
        $.ajax({
            type:'get',
            url:'php/shopdata.php',
            success:function(data){
                var d=JSON.parse(data);
                //console.log(d)
                $(d).each(function(i){
                    //console.log(d[i].shopid)
                    if(shop==d[i].shopid){
                        //console.log(shop)
                        $('.shop_all').find('h3').html(d[i].title);
                        $(document)[0].title=d[i].title+'-商品详情页';
                        $('.pic_normal').find('img').attr('src',d[i].src);
                        $('.pic_large').find('img').attr('src',d[i].src);
                        $('.pic_small').find('img').eq(0).attr('src',d[i].src);
                        $('.addcart_btn').attr('shopid',d[i].shopid);
                        $('.shop_price').find('.dd_price').html('<small>￥</small>'+d[i].price.replace(/[^0-9.]/g,''));
                    }
                })
            }
        })
    }
    new Detail()
})