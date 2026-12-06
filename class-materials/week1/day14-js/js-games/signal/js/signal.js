function traffic_signal(){
    var signal_light=document.getElementsByClassName('signal');
    var signal_info=document.getElementsByClassName('info');
    // Arrays
    signal_light[0].style.background = "green";
    signal_light[1].style.background = "gray";
    signal_light[2].style.background = "gray";

    signal_info[0].style.display="block";
    signal_info[1].style.display="none";
    signal_info[2].style.display="none";

    function activate_yellow(){
        signal_light[0].style.background = "gray";
        signal_light[1].style.background = "yellow";
        signal_light[2].style.background = "gray";

        signal_info[0].style.display="none";
        signal_info[1].style.display="block";
        signal_info[2].style.display="none";
    }

    function activate_red(){
        signal_light[0].style.background = "gray";
        signal_light[1].style.background = "gray";
        signal_light[2].style.background = "red";

        signal_info[0].style.display="none";
        signal_info[1].style.display="none";
        signal_info[2].style.display="block";
    }
    // activate_yellow();
    // activate_red();
   setTimeout(activate_yellow,3000);//happen after 3 sec
   setTimeout(activate_red,6000);//happen after 6 sec

}
setInterval(traffic_signal,9000);
traffic_signal();