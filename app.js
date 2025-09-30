const express = require("express");
const axios = require("axios");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const COCKTAIL_API_BASE = "https://www.thecocktaildb.com/api/json/v1/1";

app.get("/", async (req, res) => {
    try {
        const randomResponse = await axios.get(
            `${COCKTAIL_API_BASE}/random.php`,
        );
        const categoriesResponse = await axios.get(
            `${COCKTAIL_API_BASE}/list.php?c=list`,
        );

        res.render("index", {
            cocktail: randomResponse.data.drinks[0],
            categories: categoriesResponse.data.drinks,
            error: null,
        });
    } catch (error) {
        res.render("index", {
            cocktail: null,
            categories: [],
            error: "Failed to fetch data. Please try again.",
        });
    }
});

app.post("/search", async (req, res) => {
    const { searchQuery } = req.body;

    if (!searchQuery || searchQuery.trim() === "") {
        return res.render("search", {
            cocktails: [],
            searchQuery: "",
            error: "Please enter a cocktail name to search.",
        });
    }

    try {
        const response = await axios.get(
            `${COCKTAIL_API_BASE}/search.php?s=${searchQuery}`,
        );
        res.render("search", {
            cocktails: response.data.drinks || [],
            searchQuery: searchQuery,
            error: response.data.drinks
                ? null
                : "No cocktails found with that name.",
        });
    } catch (error) {
        res.render("search", {
            cocktails: [],
            searchQuery: searchQuery,
            error: "Failed to search cocktails. Please try again.",
        });
    }
});

app.get("/category/:categoryName", async (req, res) => {
    const { categoryName } = req.params;

    try {
        const cocktailsResponse = await axios.get(
            `${COCKTAIL_API_BASE}/filter.php?c=${categoryName}`,
        );
        const categoriesResponse = await axios.get(
            `${COCKTAIL_API_BASE}/list.php?c=list`,
        );

        res.render("category", {
            cocktails: cocktailsResponse.data.drinks || [],
            selectedCategory: categoryName,
            categories: categoriesResponse.data.drinks,
            error: null,
        });
    } catch (error) {
        res.render("category", {
            cocktails: [],
            selectedCategory: categoryName,
            categories: [],
            error: "Failed to fetch cocktails for this category.",
        });
    }
});

app.get("/cocktail/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const cocktailResponse = await axios.get(
            `${COCKTAIL_API_BASE}/lookup.php?i=${id}`,
        );
        const cocktail = cocktailResponse.data.drinks[0];

        res.render("cocktail", {
            cocktail: cocktail,
            error: null,
        });
    } catch (error) {
        res.render("cocktail", {
            cocktail: null,
            error: "Failed to fetch cocktail details.",
        });
    }
});

app.get("/random", async (req, res) => {
    try {
        const response = await axios.get(`${COCKTAIL_API_BASE}/random.php`);
        const cocktail = response.data.drinks[0];
        res.redirect(`/cocktail/${cocktail.idDrink}`);
    } catch (error) {
        res.redirect("/");
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
