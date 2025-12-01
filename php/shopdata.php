<?php
/**
 * @Author: Marte
 * @Date:   2017-03-11 22:11:50
 * @Last Modified by:   Marte
 * @Last Modified time: 2017-03-18 22:22:31
 */
  include('conn.php');
  $query=mysql_query('SELECT * from shop');

  $arr;
  $arr1;
  $i=0;
  while ($data=mysql_fetch_array($query,MYSQL_ASSOC)){
        $arr["shopid"]=$data["shopid"];
        $arr["src"]=$data["src"];
        $arr["title"]=$data["title"];
        $arr["price"]=$data["price"];
        $arr1[$i++]=$arr;
  }
  echo json_encode($arr1);
    /*$data=mysql_fetch_array($query);
    print_r($data['src']);
*/