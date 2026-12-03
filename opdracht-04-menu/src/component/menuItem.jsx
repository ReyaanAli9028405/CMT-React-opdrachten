const MenuItem = ({img, title, price, desc}) => {
    return (  <>
        <article className="">
      <img src={img} alt={title} />
      <h2>{title}</h2>
      <h3>€{price}</h3>
      <p>{desc}</p>
    </article>
         </> );
}
 
export default MenuItem;