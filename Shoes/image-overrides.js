window.LEARNING_IMAGE_OVERRIDES = {
    "asics-gel-kayano-14": "https://upload.wikimedia.org/wikipedia/commons/0/03/Gel-Kayano_14_Artizia.jpg",
    "converse-chuck-taylor-high": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Black_Converse_sneakers.JPG",
    "new-balance-574": "https://upload.wikimedia.org/wikipedia/commons/2/22/New_Balance_574.jpg",
    "new-balance-990v5": "https://upload.wikimedia.org/wikipedia/commons/4/42/New_Balance_Women%27s_990_Running_Shoes.jpg",
    "nike-air-force-1-82": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Nike_air_Force_1_white_on_white.jpg",
    "nike-air-max-90": "https://upload.wikimedia.org/wikipedia/commons/3/36/Nike_Air_Max_1.png",
    "nike-dunk-low": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Panda_Nike_Dunk.jpg",
    "on-cloud-5": "https://upload.wikimedia.org/wikipedia/commons/1/1d/ISS-40_Thunderheads_near_Borneo.jpg",
    "puma-suede-classic": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Puma_Suede.jpg",
    "salomon-xt-6": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Salomon_cross_country_skies_SLab_Skate.jpg",
    "vans-old-skool": "https://upload.wikimedia.org/wikipedia/commons/8/88/Vans_%28brand%29_logo.svg"
};

(function applyLearningImages() {
    const apply = items => {
        if (!Array.isArray(items)) return;
        items.forEach(item => {
            const imageUrl = window.LEARNING_IMAGE_OVERRIDES[item.id];
            if (imageUrl) item.imageUrl = imageUrl;
        });
    };
    if (window.LEARNING_PROJECT) apply(window.LEARNING_PROJECT.items);
    apply(window.SHOE_DB);
})();
