(function (global) {
    var dc = {};
  
    // Categories
    dc.categories = [
      {name: "Lunch", short_name: "L"},
      {name: "Dinner", short_name: "D"},
      {name: "Sushi", short_name: "S"},
      {name: "Appetizers", short_name: "A"},
      {name: "Dessert", short_name: "DS"}
    ];
  
    // Random category short_name
    dc.getRandomCategoryShortName = function () {
      var randomIndex = Math.floor(Math.random() * dc.categories.length);
      return dc.categories[randomIndex].short_name;
    };
  
    // Load menu items
    dc.loadMenuItems = function (categoryShortName) {
      console.log("Loading menu for category: " + categoryShortName);
  
      fetch("snippets/menu-items.html")
        .then(function (response) {
          return response.text();
        })
        .then(function (html) {
          document.querySelector("#main-content").innerHTML = html;
          document.querySelector("#main-content h2").innerText =
            "Category: " + categoryShortName;
        })
        .catch(function (err) {
          console.error("Error loading menu items: ", err);
        });
  
      // Set new random category for next click
      dc.randomCategoryShortName = dc.getRandomCategoryShortName();
    };
  
    // Click on logo goes back to home
    document.addEventListener("DOMContentLoaded", function () {
      var logo = document.getElementById("logo");
      logo.addEventListener("click", function () {
        location.reload(); // simple way to go back to home
      });
    });
  
    // Initial random category
    dc.randomCategoryShortName = dc.getRandomCategoryShortName();
  
    // Expose dc
    global.$dc = dc;
  
  })(window);
  