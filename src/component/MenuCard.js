import React from 'react'

const MenuCard = ({ menuData }) => {

  return (
    <>
      <section className='main-card--cointainer'>
        {menuData.map((curEle) => {

          const {id, name, category, image, description, price} = curEle; // destructure

          return (
            <>
              <div className='card-container' key={id}>
                <div className='card'>
                  <div className="card-body">
                    <span className="cardNumber card-circle subtle" >{id}</span>
                    <span className='card-author subtle'>{category}</span>
                    <h2 className='card-title'>{name}</h2>
                    <span className='card-description subtle'>{description}</span>
                  </div>
                  <div className="card-read">Image</div>

                  <img src={image} alt={name} className='card-media'></img> <br></br>
                  <b className='price-tag'>{price}</b>
                  <span className="card-tag subtle">Order Now</span>
                </div>
              </div>
            </>
          );
        })}
      </section>
    </>
  )
}

export default MenuCard
