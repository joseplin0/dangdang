<?php
/**
 * @Author: Marte
 * @Date:   2017-03-15 10:36:36
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-15 10:38:33
 */
header('Content-type: application/json');
function GetCurl($url){
    $curl=curl_init();
    curl_setopt($curl,CURLOPT_RETURNTRANSFER,1);
    curl_setopt($curl,CURLOPT_URL, $url);
    $resp = curl_exec($curl);
    curl_close($curl);
    return $resp;
}



//服装图片数据
$costume = GetCurl("http://www.dangdang.com/Standard/Framework/Core/hosts/ajax_api.php?isajax=1&page_id=317715&component_map_id=3201755&domain=mixpage.dangdang.com&areaid=0&page_type=3&areatype=0&mix=1&domain_flag=1&curr_area_id=101");
$costume = json_decode($costume,true);//解码

/*
//当当优品图片数据
$goods = GetCurl("http://www.dangdang.com/Standard/Framework/Core/hosts/ajax_api.php?isajax=1&page_id=317715&component_map_id=3208540&domain=mixpage.dangdang.com&areaid=0&page_type=3&areatype=0&mix=1&domain_flag=1&curr_area_id=101");
$goods = json_decode($goods,true);//解码
//echo json_encode($goods);
//
//日用百货图片数据
$store = GetCurl("http://www.dangdang.com/Standard/Framework/Core/hosts/ajax_api.php?isajax=1&page_id=317715&component_map_id=4056726&domain=mixpage.dangdang.com&areaid=0&page_type=3&areatype=0&mix=1&domain_flag=1&curr_area_id=101");
$store = json_decode($store,true);//解码

//孕婴童图片数据
$baby = GetCurl("http://www.dangdang.com/Standard/Framework/Core/hosts/ajax_api.php?isajax=1&page_id=317715&component_map_id=3208549&domain=mixpage.dangdang.com&areaid=0&page_type=3&areatype=0&mix=1&domain_flag=1&curr_area_id=101");
$baby = json_decode($baby,true);

*/


$arr;$arr['costume']=$costume;
//$arr['goods']=$goods;
//$arr['store']=$store;
//$arr['baby']=$baby;
echo json_encode($arr);
?>