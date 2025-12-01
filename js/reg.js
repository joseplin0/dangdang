/*
* @Author: Marte
* @Date:   2017-03-13 10:51:16
* @Last Modified by:   Marte
* @Last Modified time: 2017-03-13 22:06:52
*/

$(function(){
    function Reg(){
        this.inputBox();
    }

    Reg.prototype.inputBox=function(){
        var userBox=$('.register_user input');
        var passBox=$('.register_pass input');
        var passBox2=$('.register_pass_again input');
        var codeBox=$('.register_code input');
        var readBox=$('.register_read input');
        var submitBox=$('.register_btn input');
        var input=$('.register_input input');
        var that=this;
        var bstop=[false,false,false,false,true];
        //console.log(userBox)
        //console.log(input)



        input.on('focus',function(){
            $(this).next().removeClass();//获取焦点时移除图标;
        })
        input.not(':first').on('blur',function(){
            $(this).parent().next().children('span').css('color','').html('');
        })


        //用户名(邮箱/手机号)
        var rgPhone=/(^1[34578]\d{9}$)|(^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$)/;
        //var rgEmail=//g;
        userBox.select()//默认选中用户名框;
        .on('focus',function(){//用户名框获取焦点时;
            $(this).removeClass('worn')//获取焦点时移除错误;
            .parent().next().children('span').css('color','').html('邮箱/手机号可用于登录、找回密码、接收订单通知等服务');
        })
        //失去焦点验证用户名信息;
        userBox.on('blur',function(){
            if($(this).val()==''){
                return false;
            }else{//输入框不为空时,执行验证;
                if(rgPhone.test($(this).val())){
                    //用户名验证正确时
                    $.ajax({//验证是否重名;
                        type:'get',
                        url:'php/reg.php',
                        data:{
                            name:$(this).val()
                        },
                        success:function(data){
                            if(data){
                                console.log(userBox.val())
                                userBox.addClass('worn').next().addClass('icon_wrong');
                                userBox.parent().next().children('span').css('color','#f00000').html('用户名已经存在');
                                bstop[0]=false;
                            }else{
                                console.log(userBox.val())
                                userBox.next().addClass('icon_ok');
                                userBox.parent().next().children('span').css('color','').html('');
                                bstop[0]=true;
                            }
                        }
                    })
                }else{//验证错误
                    $(this).addClass('worn')//错误输入框变红
                    .next().addClass('icon_wrong');//出现错误图标
                    $(this).parent().next().children('span').css('color','#f00000').html('邮箱/手机格式不正确，请重新输入');
                    bstop[0]=false;
                }
            }
        })
        //密码
        passBox.on('focus',function(){//密码框获取焦点时;
            $(this).removeClass('worn')
            .parent().next().children('span').html('密码为6-20个字符，可有英文、数字、符号组成');
        })
        //失去焦点验证密码信息;
        var rgPass=/^[\w.]{6,20}$/;
        //失去焦点验证密码信息;
        passBox.on('blur',function(){
            if($(this).val()==''){
                return false;
            }else{
                if(rgPass.test($(this).val())){//密码验证
                    $(this).next().addClass('icon_ok');//
                    $(this).parent().next().children('span').css('color','').html('');
                    bstop[1]=true;
                }else{
                    $(this).addClass('worn')//错误输入框变红
                    .next().addClass('icon_wrong');//出现错误图标
                    $(this).parent().next().children('span').css('color','#f00000').html('密码长度6-20个字符，请重新输入');
                    bstop[1]=true;
                }
            }
        })
        //重复密码
        //重复密码框获取焦点时;
        passBox2.on('focus',function(){
            $(this).removeClass('worn')
            .parent().next().children('span').html('请再次输入密码');
        })
        //重复密码框失去焦点时;
        passBox2.on('blur',function(){
            if($(this).val()==''){
                return false;
            }else{
                if($(this).val()==passBox.val()){
                    $(this).next().addClass('icon_ok');//
                    $(this).parent().next().children('span').css('color','').html('');
                    bstop[2]=true;
                }else{
                    $(this).addClass('worn')//错误输入框变红
                    .next().addClass('icon_wrong');//出现错误图标
                    $(this).parent().next().children('span').css('color','#f00000').html('两次输入的密码不一致，请重新输入');
                    bstop[2]=false;
                }
            }
        })
        //验证码
        var codeNum=String(Math.random()).substr(2,4);//随机验证码
        $('.code_pic').html(codeNum);//
        $('.register_code a').on('click',function(){//点击图片及链接时更换随机验证码
            codeNum=String(Math.random()).substr(2,4);
            $('.code_pic').html(codeNum);
        })
        //验证码框获取焦点时;
        codeBox.on('focus',function(){
            $(this).removeClass('worn')
            .parent().next().children('span').html('请输入图片中的数字');
        })
        //验证码框失去焦点时;
        codeBox.on('blur',function(){
            if($(this).val()==''){
                return false;
            }else{
                if($(this).val()==codeNum){
                    $(this).next().addClass('icon_ok');//
                    $(this).parent().next().children('span').css('color','').html('');
                    bstop[3]=true;
                }else{
                    $(this).addClass('worn')//错误输入框变红
                    .next().addClass('icon_wrong');//出现错误图标
                    $(this).parent().next().children('span').css('color','#f00000').html('图形验证码输入错误，请重新输入');
                    bstop[3]=false;
                }
            }
        })
        //当当网条款;
        readBox.on('click',function(){
            if(readBox.prop('checked')){//选框选中时通过验证;
                $(this).parent().next().children('span').html('');
                bstop[4]=true;
            }else{//选框未选中时不通过验证;
                $(this).parent().next().children('span').css('color','#f00000').html('您必须同意当当服务条款后，才能提交注册。');
                bstop[4]=false;
            }
        })
        //注册按钮
        $('.inputbox').submit(function(){
            //点击注册按钮时，验证是否为空;
            if(userBox.val()==''){
                userBox.addClass('worn').next().addClass('icon_wrong');//出现错误图标
                userBox.parent().next().children('span').css('color','#f00000').html('邮箱/手机格式不能为空');
            }
            if(passBox.val()==''){
                passBox.addClass('worn').next().addClass('icon_wrong');//出现错误图标
                passBox.parent().next().children('span').css('color','#f00000').html('登陆密码不能为空');
            }
            if(passBox2.val()==''){
                passBox2.addClass('worn').next().addClass('icon_wrong');//出现错误图标
                passBox2.parent().next().children('span').css('color','#f00000').html('密码不能为空');
            }
            if(codeBox.val()==''){
                codeBox.addClass('worn').next().addClass('icon_wrong');//出现错误图标
                codeBox.parent().next().children('span').css('color','#f00000').html('验证码不能为空');
            }
            //开关false时，不提交
            for (var i = bstop.length - 1; i >= 0; i--) {
                if(!bstop[i]){
                    return false;
                }
            };
        })
    }
   new Reg();






    function Login(){
        this.loginBox()
    }
    Login.prototype.loginBox=function(){
        var input=$("#login input:not(:checkbox)")
        var loginUser=$(".login_user input");
        var loginPass=$('.login_password input');
        var loginCheck=$('.auto_login input');
        var loginCode=$('.login_code input');
        var bstop=[false,false];
        //console.log(input);
        //.removeClass('hover')
        input.on('blur',function(){
            $(this).parent().removeClass('hover')//失去焦点时边框变浅;
            .next().children('span').css('color','').html('');
        })
        //获取用户框焦点
        loginUser.on('focus',function(){
            $(this).parent().addClass('hover')//获取焦点时边框变深
            .next().children('span').html('请输入邮箱/手机号');
        })
        //获取密码框焦点
        loginPass.on('focus',function(){
            $(this).parent().addClass('hover')//获取焦点时边框变深
            .next().children('span').html('请输入长度6-20个字符的密码');
        })
        //登录验证码
        var codeNum=String(Math.random()).substr(2,4);//随机验证码
        $('.login_code_pic').html(codeNum);//
        $('.login_code a').on('click',function(){//点击图片及链接时更换随机验证码
            codeNum=String(Math.random()).substr(2,4);
            $('.login_code_pic').html(codeNum);
        })
        //验证码框获取焦点时;
        loginCode.on('focus',function(){
            $(this).addClass('hover').removeClass('worn').parent()
            .next().children('span').css('color','').html('请输入图片中的数字');
            $(this).prev().hide()
        }).on('blur',function(){//失去焦点时
            //$(this).prev().show()
            if($(this).val()==codeNum){
                $(this).removeClass('hover')
                bstop[1]=true;
            }else{
                $(this).addClass('worn')//错误输入框变红
                .next().addClass('icon_wrong');//出现错误图标
                $(this).parent().next().children('span').css('color','#f00000').html('图形验证码输入错误，请重新输入');
                bstop[1]=false;
            }
        })

        //自动登录框
        loginCheck.on('click',function(){
            if($(this).prop('checked')){
                $(this).next('span').html('请勿在公用电脑上勾选此选项');
            }else{
                $(this).next('span').html('七天内自动登录');
            }
        })
        /*$.ajax({
                type:'post',
                url:'php/login.php',
                success:function(data){
                    console.log(data)
                }
            })*/
        console.log(bstop)
        $('#login').submit(function(){
            if(loginCode.val()=='' ||loginCode.val()!=codeNum){
                loginCode.addClass('worn').parent()
                .next().children('span').css('color','red').html('请输入图片中的数字');
                loginCode.prev().css('color','red')
                bstop[0]=false;
            }
            if(loginUser.val()==''){
                loginUser.parent().addClass('worn')
                .next().children('span').css('color','red').html('请输入邮箱/手机号');
                bstop[0]=false;
            }
            if(loginPass.val()==''){
                loginPass.parent().addClass('worn')
                .next().children('span').css('color','red').html('请输入长度6-20个字符的密码');;
                bstop[0]=false;
            }
            $.ajax({
                type:'post',
                url:'php/login.php',
                /*data:{
                    username:loginUser.val(),
                    password:loginPass.val()
                }*/
                success:function(data){
                    if(data){
                        bstop[0]=true;
                    }else{
                        bstop[0]=false;
                    }
                }
            })
            for(var i=0;i<2;i++){
                if(!bstop[i]){
                    return false;
                }
            }
        })

    }

    new Login()
})