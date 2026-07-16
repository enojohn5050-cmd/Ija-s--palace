@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{
    font-family:'Poppins',sans-serif;
    background:#f8f8f5;
    color:#333;
    line-height:1.6;
}

header{
    background:#234b35;
    color:white;
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:18px 8%;
    position:sticky;
    top:0;
    z-index:1000;
    box-shadow:0 5px 15px rgba(0,0,0,.15);


}
.logo h2{
    font-family:'Cinzel', serif;
    font-size:32px;
    font-weight:700;
    color:#d4af37;
    letter-spacing:2px;
    text-transform:uppercase;
    animation:slideLeft 1s ease;
    transition:.3s;
}

.logo h2:hover{
    color:#f5d76e;
    transform:scale(1.05);
}



@keyframes slideLeft{
    from{
        opacity:0;
        transform:translateX(-50px);
    }
    to{
        opacity:1;
        transform:translateX(0);
    }
}

nav{
    display:flex;
    gap:30px;
}

nav a{
    position:relative;
    color:white;
    text-decoration:none;
    font-weight:500;
    transition:.3s;
}

nav a:hover{
    color:#d4af37;
}

nav a::after{
    content:"";
    position:absolute;
    left:0;
    bottom:-6px;
    width:0;
    height:2px;
    background:#d4af37;
    transition:.3s;
}

nav a:hover::after{
    width:100%;
}

.menu-toggle{
    display:none;
    font-size:32px;
    cursor:pointer;
    background:none;
    border:none;
    color:white;
}

.hero{
    min-height:90vh;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    text-align:center;
    padding:50px 10%;
    background:linear-gradient(rgba(35,75,53,.85),rgba(35,75,53,.85)),
    url("https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600");
    background-size:cover;
    background-position:center;
    color:white;
    animation:fadeIn 1.5s ease;
}

.hero h1{
    font-size:60px;
    margin-bottom:20px;
    animation:zoomIn 1.2s ease;
}

.hero p{
    max-width:700px;
    margin-bottom:30px;
    font-size:18px;
    animation:fadeIn 2s ease;
}

.hero-btn{
    display:inline-block;
    margin-top:20px;
    padding:15px 35px;
    background:#d4af37;
    color:#234b35;
    text-decoration:none;
    font-weight:600;
    border-radius:50px;
    transition:.3s;
    animation:zoomIn 1.5s ease;
    box-shadow:0 10px 25px rgba(212,175,55,.35);

}

.hero-btn:hover{
    background:white;
    color:#234b35;
    transform:translateY(-5px);
}

section{padding:90px 10%;}
section h2{text-align:center;color:#234b35;margin-bottom:20px;font-size:38px;}
section>p{text-align:center;max-width:800px;margin:auto auto 40px;}

.about-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:30px;}

.about-item,.services-item,.contact-item{
    transition:.4s;
}

.about-item{
    background:white;
    padding:30px;
    border-radius:15px;
    box-shadow:0 8px 20px rgba(0,0,0,.08);
}
.about-item:hover{transform:translateY(-12px);box-shadow:0 15px 30px rgba(0,0,0,.15);}
.about-item h4{color:#234b35;margin-bottom:10px;}

.services-item{
    background:white;
    max-width:700px;
    margin:auto;
    padding:40px;
    border-radius:20px;
    box-shadow:0 10px 20px rgba(0,0,0,.08);
}
.services-item:hover{transform:scale(1.03);}
.services-item ul{margin-top:20px;padding-left:25px;}
.services-item li{margin:15px 0;font-size:17px;}

.contact-item{
    text-align:center;
    background:linear-gradient(135deg,#0d2417,#060a08);
    color:rgb(255, 249, 249);
    padding:40px;
    border-radius:20px;
}
.contact-item h2{
    color:#ffffff;
}

.contact-item:hover{transform:translateY(-8px);}
.contact-item p{margin:15px 0;}

.book form{max-width:700px;margin:auto;display:flex;flex-direction:column;}
.book label{margin-top:20px;margin-bottom:8px;font-weight:600;}
.book input,.book select,.book textarea{
    padding:15px;border:1px solid #ddd;border-radius:10px;font-size:16px;outline:none;transition:.3s;
}
.book input:focus,.book select:focus,.book textarea:focus{border-color:#234b35;}
.book button{
    margin-top:30px;
    background:#234b35;
    color:white;
    border:none;
    padding:16px;
    border-radius:10px;
    cursor:pointer;
    font-size:18px;
    transition:.3s;
}
.book button:hover{
    background:#d4af37;
    color:black;
    transform:scale(1.05);
    box-shadow:0 10px 20px rgba(0,0,0,.2);
}

footer{
    background:#1b3427;
    color:white;
    text-align:center;
    padding:50px 10%;
}
.socials{margin:25px 0;}
.socials a{color:white;text-decoration:none;margin:0 15px;transition:.3s;}
.socials a:hover{color:#d4af37;}

@media (max-width:768px){
    header{flex-wrap:wrap;}
    nav{
        display:none;
        width:100%;
        flex-direction:column;
        background:#234b35;
        margin-top:20px;
        padding:20px;
    }
    nav.active{display:flex;}
    .menu-toggle{display:block;}
    .hero h1{font-size:42px;}
    section{padding:70px 6%;}
}

@keyframes zoomIn{
    from{opacity:0;transform:scale(.8);}
    to{opacity:1;transform:scale(1);}
}

@keyframes fadeIn{
    from{opacity:0;transform:translateY(40px);}
    to{opacity:1;transform:translateY(0);}
}
