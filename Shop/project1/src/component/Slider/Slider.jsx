import  pic1 from "../../assets/img/pic1.webp" 
import  pic2 from "../../assets/img/pic2.webp"
import  pic3 from "../../assets/img/pic3.webp"
import  Slider  from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Slider_IMG(){
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay:true,
        autoplaySpeed:3000

  };
  const images = [pic1,pic2,pic3]

  return(
       <Slider {...settings}>
            {
               images.map((image) =>(
                <img className="slider_img" src={image} alt="slider_pic"  />
               ))
            }
       </Slider>
  )

}