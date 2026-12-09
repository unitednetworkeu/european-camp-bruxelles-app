// Foto moderne dei luoghi delle visite: solo licenza CC0 o pubblico dominio (Wikimedia Commons), scelte da Daniele il 9/12/2026.
// Nessun obbligo di attribuzione: il nome dell'autore è indicato per cortesia.
export type Photo = { src: string; page: string; license: 'CC0' | 'Pubblico dominio'; author: string }

export const stopPhotos: Record<string, Record<string, Photo[]>> = {
  "bruges": {
    "minnewater": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Lake_of_Love_in_Bruges.JPG/1280px-Lake_of_Love_in_Bruges.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Lake_of_Love_in_Bruges.JPG",
        "license": "Pubblico dominio",
        "author": "Luu"
      }
    ],
    "begijnhof": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Begijnhof_Brugge_Binnenplein_Westkant_1.jpg/1280px-Begijnhof_Brugge_Binnenplein_Westkant_1.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Begijnhof_Brugge_Binnenplein_Westkant_1.jpg",
        "license": "CC0",
        "author": "Torsade de Pointes"
      }
    ],
    "onze-lieve-vrouw": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Onze_Lieve_Vrouwekerk%2C_Bruges.JPG/1280px-Onze_Lieve_Vrouwekerk%2C_Bruges.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Onze_Lieve_Vrouwekerk%2C_Bruges.JPG",
        "license": "Pubblico dominio",
        "author": "Lin ChangChih"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Gruut_brug.JPG/1280px-Gruut_brug.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gruut_brug.JPG",
        "license": "Pubblico dominio",
        "author": "Julien Bertrand"
      }
    ],
    "dijver": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Rozenhoedkaai_late_afternoon.jpg/1280px-Rozenhoedkaai_late_afternoon.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Rozenhoedkaai_late_afternoon.jpg",
        "license": "Pubblico dominio",
        "author": "Tony Grist"
      }
    ],
    "vismarkt": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Huidenvettersplein.jpg/1280px-Huidenvettersplein.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Huidenvettersplein.jpg",
        "license": "Pubblico dominio",
        "author": "Tony Grist"
      }
    ],
    "burg": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/The_Basilica_of_the_Holy_Blood_and_Adjacent_Buildings%2C_Bruges%2C_Belgium.jpg/1280px-The_Basilica_of_the_Holy_Blood_and_Adjacent_Buildings%2C_Bruges%2C_Belgium.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:The_Basilica_of_the_Holy_Blood_and_Adjacent_Buildings%2C_Bruges%2C_Belgium.jpg",
        "license": "CC0",
        "author": "Julian Lupyan"
      }
    ],
    "markt": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Grote_Markt%2C_Brugge.jpg/1280px-Grote_Markt%2C_Brugge.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Grote_Markt%2C_Brugge.jpg",
        "license": "Pubblico dominio",
        "author": "Tony Grist"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Belfry_of_Brugge_-_IMG_4842.JPG/1280px-Belfry_of_Brugge_-_IMG_4842.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Belfry_of_Brugge_-_IMG_4842.JPG",
        "license": "Pubblico dominio",
        "author": "Daderot"
      }
    ],
    "jan-van-eyck": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Mirror_Quay_in_Bruges.JPG/1280px-Mirror_Quay_in_Bruges.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Mirror_Quay_in_Bruges.JPG",
        "license": "Pubblico dominio",
        "author": "Luu"
      }
    ],
    "mulini": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Sint-Janshuismolen_Brugge_-_2024.jpg/1280px-Sint-Janshuismolen_Brugge_-_2024.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Sint-Janshuismolen_Brugge_-_2024.jpg",
        "license": "CC0",
        "author": "STEFGLIB"
      }
    ],
    "sint-anna": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Balstraat_Jeruzalemkerk_Br%C3%BCgge.jpeg/1280px-Balstraat_Jeruzalemkerk_Br%C3%BCgge.jpeg",
        "page": "https://commons.wikimedia.org/wiki/File:Balstraat_Jeruzalemkerk_Br%C3%BCgge.jpeg",
        "license": "CC0",
        "author": "Oursana"
      }
    ],
    "sint-salvator": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sint-Salvatorskathedraal_-_Bruges_-_IMG_4687.JPG/1280px-Sint-Salvatorskathedraal_-_Bruges_-_IMG_4687.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Sint-Salvatorskathedraal_-_Bruges_-_IMG_4687.JPG",
        "license": "Pubblico dominio",
        "author": "Daderot"
      }
    ]
  },
  "gand": {
    "sint-baafs": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Gent_Sint-Baafskathedraal.JPG/1280px-Gent_Sint-Baafskathedraal.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_Sint-Baafskathedraal.JPG",
        "license": "Pubblico dominio",
        "author": "Torsade de Pointes"
      }
    ],
    "belfort": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Gent-Belfort_%281%29.JPG/1280px-Gent-Belfort_%281%29.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent-Belfort_%281%29.JPG",
        "license": "CC0",
        "author": "Romaine"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Gilded_Dragon_of_the_Belfry_of_Ghent%2C_Belgium.jpg/1280px-Gilded_Dragon_of_the_Belfry_of_Ghent%2C_Belgium.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Gilded_Dragon_of_the_Belfry_of_Ghent%2C_Belgium.jpg",
        "license": "CC0",
        "author": "Julian Lupyan"
      }
    ],
    "stadhuis": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Gent_Stadhuis_Hoek_Hoogpoort_Botermarkt.JPG/1280px-Gent_Stadhuis_Hoek_Hoogpoort_Botermarkt.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_Stadhuis_Hoek_Hoogpoort_Botermarkt.JPG",
        "license": "Pubblico dominio",
        "author": ""
      }
    ],
    "sint-niklaas": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/View_of_Korenmarkt_and_Saint_Nicholas%27_Church_from_Sint-Michielsbrug_just_before_sunset%2C_Ghent%2C_2015.jpg/1280px-View_of_Korenmarkt_and_Saint_Nicholas%27_Church_from_Sint-Michielsbrug_just_before_sunset%2C_Ghent%2C_2015.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:View_of_Korenmarkt_and_Saint_Nicholas%27_Church_from_Sint-Michielsbrug_just_before_sunset%2C_Ghent%2C_2015.jpg",
        "license": "CC0",
        "author": "DimiTalen"
      }
    ],
    "sint-michielsbrug": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Gent-Sint-Michielsbrug_%281%29.JPG/1280px-Gent-Sint-Michielsbrug_%281%29.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent-Sint-Michielsbrug_%281%29.JPG",
        "license": "CC0",
        "author": "Romaine"
      }
    ],
    "graslei": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/The_Graslei%2C_Gent.jpg/1280px-The_Graslei%2C_Gent.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:The_Graslei%2C_Gent.jpg",
        "license": "CC0",
        "author": "Poliphilo"
      }
    ],
    "groentenmarkt": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Groot_Vleeshuis_%2835231237875%29.jpg/1280px-Groot_Vleeshuis_%2835231237875%29.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Groot_Vleeshuis_%2835231237875%29.jpg",
        "license": "Pubblico dominio",
        "author": "Brian Dooley"
      }
    ],
    "gravensteen": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Gravensteen%2C_Ghent.jpg/1280px-Gravensteen%2C_Ghent.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Gravensteen%2C_Ghent.jpg",
        "license": "CC0",
        "author": "Poliphilo"
      }
    ],
    "patershol": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Gent_summer_2007_16.JPG/1280px-Gent_summer_2007_16.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_summer_2007_16.JPG",
        "license": "Pubblico dominio",
        "author": "Werneuchen"
      }
    ],
    "vrijdagmarkt": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Gent_Volkshuis.JPG/1280px-Gent_Volkshuis.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_Volkshuis.JPG",
        "license": "Pubblico dominio",
        "author": "Torsade de Pointes"
      },
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Dulle_Griet%2C_Ghent%2C_Belgium.jpg/1280px-Dulle_Griet%2C_Ghent%2C_Belgium.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Dulle_Griet%2C_Ghent%2C_Belgium.jpg",
        "license": "CC0",
        "author": "Julian Lupyan"
      }
    ],
    "rabot": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Gent_Rabot_1.JPG/1280px-Gent_Rabot_1.JPG",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_Rabot_1.JPG",
        "license": "CC0",
        "author": "Torsade de Pointes"
      }
    ],
    "prinsenhof": [
      {
        "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Gent_-_Prinsenhofplein_-_Statue_of_Charles_V_%28Keizer_Karel%29.jpg/1280px-Gent_-_Prinsenhofplein_-_Statue_of_Charles_V_%28Keizer_Karel%29.jpg",
        "page": "https://commons.wikimedia.org/wiki/File:Gent_-_Prinsenhofplein_-_Statue_of_Charles_V_%28Keizer_Karel%29.jpg",
        "license": "CC0",
        "author": "Romainbehar"
      }
    ]
  }
}
