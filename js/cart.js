/*
* @Author: Marte
* @Date:   2017-03-14 14:22:19
* @Last Modified by:   Marte
* @Last Modified time: 2017-03-16 17:30:10
*/


    function Shopcart(){
        this.idarr=[];
        this.numarr=[];
        this.init();
        this.allSelect();
        this.empty();
        this.totalprice();
        this.addshoptrue=null;
    }
    Shopcart.prototype.init=function(){
        var that=this;

        //请求图片数据,加载dom
        $.ajax({
            type:'get',
            url:'php/shopdata.php',
            success:function(data){
                //console.log(data)
                var d=JSON.parse(data);
                var tablist=$('.tab_shoplist').children();
                tablist.each(function(i){
                    //console.log(d[i].title)
                    $(this).find('.tabimg').children().attr('src',d[i].src);
                    $(this).find('.tabimg').children().attr('shopid',d[i].shopid);
                    $(this).find('.tabtitle').children().html(d[i].title);
                    $(this).find('.tabprice').html(d[i].price);
                    $(this).find('a').not('.addbtn').attr('href','detail.html?shopid='+d[i].shopid);
                })


                //that.totalprice();
            }
        })
        method.setCartNum($('.cartnum'));
        //如果cookid存在创建商品
        if(method.getCookie('shopid')){
            var s=method.getCookie('shopid').split(',');
            var n=method.getCookie('shopnum').split(',');
            for(var i=0;i<s.length;i++){
                //console.log[j]
                that.createShop(s[i],n[i]);
                //console.log(n[i])
            }
        }

        //点击加入购物车按钮(购物车页面)
        $('.addbtn').on('click',function(){
            var shopid=$(this).prev().children().attr('shopid');
            that.changeTostring();
            if($.inArray(shopid,that.idarr)!=-1){//商品存在，数量增加;
                $('.cart_shoplist:visible').each(function(){
                    if(shopid==$(this).find('img').attr('shopid')){
                        var num=$(this).find('.shoplist_num').find('input').val();
                        num++;
                        $(this).find('.shoplist_num').find('input').val(num);
                        that.numarr[that.idarr.indexOf(shopid)]=num;//将增加后的商品添加到与id的对应的位置\
                        var currenprice=$(this).find('.shoplist_price').find('span').html().replace(/[^0-9.]/ig,'');
                        $(this).find('.shoplist_moreprice').find('span').html('￥'+(currenprice*num).toFixed(2));
                        method.addCookie('shopnum',that.numarr,7);
                    }
                })
                //console.log(1)
                that.totalprice();
            }else{//商品不存在,创建
                that.idarr.push(shopid)
                method.addCookie('shopid',that.idarr.toString(),7);
                that.numarr.push(1)
                method.addCookie('shopnum',that.numarr,7);
                that.createShop(shopid,1);
                method.setCartNum($('.cartnum'));
                that.totalprice();
                //console.log(2)
            }
        })

        //删除单个商品
        var delBtn=$('.shoplist_do').find('a:eq(1)');
        delBtn.on('click',function(){
            //alert(1)
            that.changeTostring();
            $(this).parents('.cart_shoplist').remove();
            that.delShopCookie($(this).parents('.cart_shoplist').find('img').attr('shopid'));//传入删除的商品id;
            that.totalprice();
            method.setCartNum($('.cartnum'));
        })

        //删除全部商品
        $('#delall').on('click',function(){
            $('.cart_shoplist:visible').each(function(){
                if($(this).find('input:checkbox').is(':checked')){
                    $(this).remove();
                    that.delShopCookie($(this).find('img').attr('shopid'));
                }
            })
            that.totalprice();
            method.setCartNum($('.cartnum'));
        })
        //数量增加
        $('.numadd').on('click',function(){
            var $count=$(this).parents('.cart_shoplist').find('.shoplist_num input').val();
            $count++;
            if($count>=99){
                $count=99;
            }
            $(this).parents('.cart_shoplist').find('.shoplist_num input').val($count);
            $(this).parents('.cart_shoplist').find('.shoplist_moreprice').find('span').html('￥'+that.moreprice($(this)));
            that.totalprice();
            that.setcookie($(this));
        });
        //数量减少
        $('.numcut').on('click',function(){
            var $count=$(this).parents('.cart_shoplist').find('.shoplist_num input').val();
            $count--;
            if($count<=1){
                $count=1;
            }
            $(this).parents('.cart_shoplist').find('.shoplist_num input').val($count);
            $(this).parents('.cart_shoplist').find('.shoplist_moreprice').find('span').html('￥'+that.moreprice($(this)));
            that.totalprice();
            that.setcookie($(this));
        });
        //数量框改变
        $('.shoplist_num input').on('blur',function(){
            var reg=/^\d+$/g;//只能输入数字
            var value=$(this).val();
            if(reg.test(value)){
                if(value>=99){
                    $(this).val(99);
                }else if(value<=1){
                    $(this).val(1);
                }else{
                    $(this).val(value);
                }
            }else{
                $(this).val(1);
            }
            $(this).parents('.cart_shoplist').find('.shoplist_moreprice').find('span').html('￥'+that.moreprice($(this)));
            that.totalprice();
            that.setcookie($(this));
        });
        //单选
        $('.singlecheck').on('change',function(){
            if($('.singlecheck:checked').length==$('.singlecheck').length){
                $('.checkall').prop('checked',true);
            }else{
                $('.checkall').prop('checked',false);
            }
            var currenprice=$(this).parents('.cart_shoplist').find('.shoplist_moreprice').find('span')
            if($(this).is(':checked')){
                currenprice.html('￥'+that.moreprice($(this)));
                //alert(1)
            }else{
                currenprice.html('￥0.00');
            }
            that.totalprice();
        })
       //console.log($('.cart_shoplist').length)
        //全选
        $('.checkall').on('click',function(){
            var moreprice=$('.cart_shoplist:visible').find('.shoplist_moreprice').find('span');
            if($(this).is(':checked')){
                $('.cart_shoplist:visible').find('input:checkbox').prop('checked',true);
                $('.checkall').prop('checked',true);
                /*moreprice.each(function(){
                    console.log(moreprice.eq(i))
                    var currenprice=parseFloat(moreprice.eq(i).html().replace(/[^0-9.]/ig,''))
                    var num=$('.cart_shoplist:visible').find('.shoplist_num').eq(i).val
                    moreprice.eq(i).html('￥'+currenprice*num)
                })*/
                //alert(1)
            }else{
                $('.cart_shoplist:visible').find('input:checkbox').prop('checked',false);
                $('.checkall').prop('checked',false);
                /*moreprice.each(function(){
                    moreprice.eq(i).html('￥0.00')
                })*/
                //alert(2)
            }
            //全选框计算单件商品总价;
            /*moreprice.each(function(){
                //console.log(moreprice.eq(i).html())
                if($('.singlecheck').eq(i).is(':checked')){
                    moreprice.eq(i).html('￥'+that.moreprice(moreprice.eq(i)));
                    //alert(1)
                    //alert(1)
                }else{
                    moreprice.eq(i).html('￥0.00');
                }
            })*/
            that.totalprice();
        })
    }
    Shopcart.prototype.empty=function(){
        if(method.getCookie('shopid')){
            $('.cart_empty').css('display','none');
            $('.cart_add').css('display','block')
        }else{
            $('.cart_empty').css('display','block');
            $('.cart_add').css('display','none')
        }
    }
    //将缓存转换成字符串;
    Shopcart.prototype.changeTostring=function(){
        if(method.getCookie('shopid')){
            this.idarr=method.getCookie('shopid').split(',');
        }else{
            this.idarr=[];
        }
        if(method.getCookie('shopnum')){
            this.numarr=method.getCookie('shopnum').split(',');
        }else{
            this.numarr=[];
        }
    }
    //创建商品
    Shopcart.prototype.createShop=function(id,num){
        var that=this
        $.ajax({
            type:'get',
            url:'php/shopdata.php',
            success:function(data){
                var dataArr=JSON.parse(data);
                //console.log(dataArr[0])
                for(var i=0;i<dataArr.length;i++){
                    var cloneshop=$('.cart_shoplist:hidden').clone(true);
                    if(id==dataArr[i].shopid){//创建与传入的id值一样的商品;
                        //alert(dataArr[i].shopid)
                        cloneshop.find('.shoplist_img').find('img').attr('src',dataArr[i].src)
                        cloneshop.find('.shoplist_img').find('img').attr('shopid',dataArr[i].shopid)
                        cloneshop.find('.shoplist_title').find('a').html(dataArr[i].title);
                        cloneshop.find('.shoplist_price').find('span').html(dataArr[i].price);
                        cloneshop.find('.shoplist_num').find('input').val(num)
                        cloneshop.find('.shoplist_img,.shoplist_title').find('a').attr('href','detail.html?shopid='+dataArr[i].shopid)
                        //var num=cloneshop.find('.shoplist_num').find('input').val()
                        var currenprice=cloneshop.find('.shoplist_price').find('span').html().replace(/[^0-9.]/ig,'');
                        cloneshop.find('.shoplist_moreprice').find('span').html('￥'+(currenprice*num).toFixed(2));
                        cloneshop.css('display','block');
                        $('.cart_shop').append(cloneshop);
                        that.totalprice();
                        that.empty();
                    }
                }
            }
        })
    }
    //删除当个商品
    Shopcart.prototype.delShopCookie=function(inx){
        var arr=[];
        for(var i=0;i<this.idarr.length;i++){
            if(inx!=this.idarr[i]){
                arr.push(this.idarr[i]);
            }
        }
        this.numarr.splice(this.idarr.indexOf(inx),1);//从数量数组中删除相对应索引的数字;
        this.idarr=arr;
        method.addCookie('shopnum',this.numarr,7);
        method.addCookie('shopid',this.idarr,7);
        this.empty();//判断购物车是否为空;
        method.setCartNum($('.cartnum'))
    }
    Shopcart.prototype.allSelect=function(){

    }
    Shopcart.prototype.moreprice=function(row){
        var price=row.parents('.cart_shoplist').find('.shoplist_price').find('span').html().replace(/[^0-9.]/ig,'');
        //console.log(price)
        var cnum=parseInt(row.parents('.cart_shoplist').find('.shoplist_num input').val());
        return (price*cnum).toFixed(2);
    }
    //将改变后的数量的值存放到cookie
    Shopcart.prototype.setcookie=function(obj){
        this.changeTostring();
        var index=obj.parents('.cart_shoplist').find('img').attr('shopid');
        this.numarr[this.idarr.indexOf(index)]=obj.parents('.cart_shoplist').find('.shoplist_num input').val();
        method.addCookie('shopnum',this.numarr.toString(),7);
    }
    Shopcart.prototype.totalprice=function(){
        var total=0;
        var num=0;
        $('.cart_shoplist:visible').each(function(){
            if($(this).find('.singlecheck:checkbox').is(':checked')){
                total+=parseFloat($(this).find('.shoplist_moreprice').find('span').html().replace(/[^0-9.]/ig,''));
                num+=parseFloat($(this).find('.shoplist_num input').val());
            }
        });
        //console.log(total)
        $('.shop_allprice').find('strong').html('￥'+total.toFixed(2));
        //按单件算商品
        //$('.cart_buy_left').find('u').html($('.cart_shoplist:visible').find('.singlecheck:checked').length);
        //按数量算商品
        $('.cart_buy_left').find('u').html(num);
    }


    var cart=new Shopcart();
