/*
 * @Author: Marte
 * @Date:   2017-03-16 14:46:27
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-16 15:51:20
 */

function Method() {
    this.idarr=[];
    this.numarr=[];
}
//添加cookie的函数
Method.prototype.addCookie = function(key, value, day) {
        var date = new Date(); //创建日期对象
        date.setDate(date.getDate() + day); //过期时间：获取当前的日期+天数，设置给date
        document.cookie = key + '=' + encodeURI(value) + ';expires=' + date; //添加cookie，设置过期时间
    }
    //得到cookie
Method.prototype.getCookie = function(key) {
        var str = decodeURI(document.cookie);
        var arr = str.split('; ');
        for (var i = 0; i < arr.length; i++) {
            var arr1 = arr[i].split('=');
            if (arr1[0] == key) {
                return arr1[1];
            }
        }
    }
//删除cookie
Method.prototype.delCookie = function(key, value) {
    addCookie(key, value, -1); //添加的函数,将时间设置为过去时间
}
//获取cookie，改变购物车数量;
Method.prototype.setCartNum = function(obj) {

    if (this.getCookie('shopid')) {
        var num = this.getCookie('shopnum').split(',');
        obj.html(num.length);
    } else {
        obj.html(0);
    }
}


var method = new Method();