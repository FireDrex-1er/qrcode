console.log(document.body);




let BodyWidth = document.body.clientWidth / 100 * 30;
document.body.children["losange"].style.width = BodyWidth+"px"
document.body.children["losange"].style.height = BodyWidth+"px"

let losange_titreSize = (35 * document.body.clientWidth) / 1920;
document.documentElement.style.setProperty('--losange-titreSize', losange_titreSize+"px");

setInterval(() => {
    if (document.body.clientWidth <= 425) {

        BodyWidth = document.body.clientWidth / 100 * 70;
        document.body.children["losange"].style.width = BodyWidth+"px"
        document.body.children["losange"].style.height = BodyWidth+"px"
    
        losange_titreSize = (110 * document.body.clientWidth) / 1920;
        document.documentElement.style.setProperty('--losange-titreSize', losange_titreSize+"px");

        
    }if (document.body.clientWidth > 425 && document.body.clientWidth <= 768) {
        
        BodyWidth = document.body.clientWidth / 100 * 60;
        document.body.children["losange"].style.width = BodyWidth+"px"
        document.body.children["losange"].style.height = BodyWidth+"px"
    
        losange_titreSize = (80 * document.body.clientWidth) / 1920;
        document.documentElement.style.setProperty('--losange-titreSize', losange_titreSize+"px");
        

    }if (document.body.clientWidth > 768) {

        BodyWidth = document.body.clientWidth / 100 * 30;
        document.body.children["losange"].style.width = BodyWidth+"px"
        document.body.children["losange"].style.height = BodyWidth+"px"
    
        losange_titreSize = (35 * document.body.clientWidth) / 1920;
        document.documentElement.style.setProperty('--losange-titreSize', losange_titreSize+"px");

    
    }
    
}, 500);

document.getElementById("flèche").addEventListener("click",()=>{

    if ( document.body.style.left != "-100%") {

        document.body.style.animation="body1_1 3s";
        document.getElementById("flèche").style.animation="";
        document.getElementById("flèche").style.animation="flèche1_2 3s";
        setTimeout(() => {
            
            document.getElementById("flèche").style.backgroundColor="#aaa";document.getElementById("flèche").style.color="#111";
            document.getElementById("flèche").style.boxShadow="0px 0px 10px #000, 0px 0px 30px #c0f3";
            document.getElementById("flèche").style.animation="flèche2_1 10s infinite";
            document.body.style.left="-100%"
            document.getElementById("flèche").style.left="1%"
            document.getElementById("flèche").style.transform="translate(0%,-50%)";
            document.getElementById("flèche").innerHTML="🠔";
    
        }, 2900);
    }
    if ( document.body.style.left == "-100%") {

        document.body.style.animation="body1_2 3s";
        document.getElementById("flèche").style.animation="flèche2_2 3s";

        setTimeout(() => {

            document.getElementById("flèche").style.backgroundColor="#151515";document.getElementById("flèche").style.color="#ddd";
            document.getElementById("flèche").style.boxShadow="0px 0px 10px #fff5, 0px 0px 30px #f003";
            document.getElementById("flèche").style.animation="flèche1_1 10s infinite";
            document.body.style.left="0%"
            document.getElementById("flèche").style.left="99%"
            document.getElementById("flèche").style.transform="translate(-100%,-50%)";
            document.getElementById("flèche").innerHTML="🠖";
    
        }, 2900);
        
    }

});

