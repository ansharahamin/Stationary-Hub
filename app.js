var allProducts = {
  stationery: {
    writing: {
      dollar: {
        pen: {
          id: 1,
          name: "Dollar Blue Pen",
          price: 20,
          liked: false,
          src: "pen.jpg",
          description: "Smooth writing blue ball pen.",
          imgUrl: "https://img.drz.lazcdn.com/static/pk/p/60361bcc69a3c3568426f7309bdcb41d.jpg_720x720q80.jpg"
        },
        marker: {
          id: 2,
          name: "Dollar Marker",
          price: 80,
          liked: false,
          src: "marker.jpg",
          description: "Permanent marker for bold writing.",
          imgUrl: "https://source.unsplash.com/600x400/?technology,marker"
        }
      },
      piano: {
        gelpen: {
          id: 3,
          name: "Piano Gel Pen",
          price: 50,
          liked: false,
          src: "gelpen.jpg",
          description: "Smooth gel ink pen.",
          imgUrl: "https://source.unsplash.com/600x400/?technology,gelpen"
        }
      }
    },
    notebooks: {
      oxford: {
        spiral: {
          id: 4,
          name: "Spiral Notebook",
          price: 200,
          liked: false,
          src: "notebook.jpg",
          description: "High quality spiral notebook.",
          imgUrl: "https://source.unsplash.com/600x400/?technology,notebook"
        }
      }
    },
    accessories: {
      local: {
        eraser: {
          id: 5,
          name: "Eraser",
          price: 10,
          liked: false,
          src: "eraser.jpg",
          description: "Soft eraser for clean removal.",
          imgUrl: "https://source.unsplash.com/600x400/?technology,eraser"
        },
        sharpener: {
          id: 6,
          name: "Sharpener",
          price: 15,
          liked: false,
          src: "sharpener.jpg",
          description: "High quality sharpener.",
          imgUrl: "https://source.unsplash.com/600x400/?technology,sharpener"
        }
      }
    }
  }
};
(async () => {
  await loadFireflyPreset(tsParticles);

  await tsParticles.load({
    id: "tsparticles",
    options: {
      preset: "firefly",
       background: {
    color: "#000"
  },  particles: {
    number: {
      value: 80
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5
    },
    size: {
      value: 3
    },
    move: {
      enable: true,
      speed: 2
    }
  }
    }
  });
})();   

 
var allCards = document.getElementById("all-cards");
for(var products in allProducts.stationery){
  console.log(allProducts.stationery[products]);
  for(var subProducts in allProducts.stationery[products]){
    console.log(allProducts.stationery[products][subProducts]);
    for(var items in allProducts.stationery[products][subProducts]){
      console.log(allProducts.stationery[products][subProducts][items]);
      for(var key in allProducts.stationery[products][subProducts][items]){
        console.log(key + ": " + allProducts.stationery[products][subProducts][items][key]);
        allCards.innerHTML += `<div class="col">
    <div class="card h-100">
      <img src="${allProducts.stationery[products][subProducts][items][key].imgUrl}" class="card-img-top" alt="...">
      <div class="card-body">
        <h5 class="card-title bg clr">${allProducts.stationery[products][subProducts][items][key].name}</h5>
        <p class="card-text">${allProducts.stationery[products][subProducts][items].description}</p>
      </div>
    </div>
  </div>`
      }
    }
      
  }

}