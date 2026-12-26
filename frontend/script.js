
/* =========================================================
   INCOME AI : Frontend logic and FastAPI integration
   ========================================================= */

"use strict";

/* ---------- CONFIGURATION ---------- */

const CONFIG = {
    API_BASE_URL: window.location.origin,
    API_ENDPOINT: "/predict",

    // Replace 0 with the actual median fnlwgt from your training data.
    FNLWGT_DEFAULT: 189778.4
};

const REQUEST_TIMEOUT_MS = 20000;

const NOT_CONNECTED =
    "Prediction service is not connected. Please check your FastAPI backend.";


/* ---------- API ERROR ---------- */

class PredictionError extends Error {}


/* ---------- SEND DATA TO FASTAPI ---------- */

async function predictIncome(formData) {

    const base = CONFIG.API_BASE_URL.trim().replace(/\/+$/, "");

    if (!base) {
        throw new PredictionError(NOT_CONNECTED);
    }

    const controller = new AbortController();

    const timer = setTimeout(
        () => controller.abort(),
        REQUEST_TIMEOUT_MS
    );

    try {

        const response = await fetch(
            base + CONFIG.API_ENDPOINT,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify(formData),

                signal: controller.signal
            }
        );

        if (!response.ok) {

            const hint = response.status === 422
                ? "Backend rejected the input fields. Check your Pydantic model."
                : "Check your FastAPI backend logs.";

            throw new PredictionError(
                `API Error ${response.status}. ${hint}`
            );
        }

        const data = await response.json();

        return data;

    } catch (error) {

        if (error instanceof PredictionError) {
            throw error;
        }

        if (error.name === "AbortError") {
            throw new PredictionError(
                "Request timed out. Please try again."
            );
        }

        throw new PredictionError(
            NOT_CONNECTED + " Check your API URL and CORS settings."
        );

    } finally {

        clearTimeout(timer);

    }
}


/* ---------- PROCESS MODEL PREDICTION ---------- */

function parsePrediction(data) {

    let value = data?.prediction;

    if (Array.isArray(value) && value.length === 1) {
        value = value[0];
    }

    // Model output 0 = <=50K
    if (value === 0 || value === "0") {
        return "<=50K";
    }

    // Model output 1 = >50K
    if (value === 1 || value === "1") {
        return ">50K";
    }

    throw new PredictionError(
        "Invalid prediction received from backend."
    );
}


/* ---------- PAGE ELEMENTS ---------- */

const $ = (selector) => document.querySelector(selector);

const form = $("#predictForm");
const fields = $("#formFields");
const submitBtn = $("#submitBtn");

const capitalExtra = $("#capitalExtra");
const loadingState = $("#loadingState");
const errorState = $("#errorState");

const resultSection = $("#result");
const resultCard = $("#resultCard");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let isSubmitting = false;


/* ---------- SCROLL ---------- */

function scrollToElement(element, block = "start") {

    element.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block
    });

}


/* ---------- PAGE LOAD AND REVEAL ---------- */

document.documentElement.classList.add("js");

setTimeout(() => {
    document.documentElement.classList.add("loaded");
}, 450);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        { threshold: 0.08 }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
        revealObserver.observe(el);
    });


    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) return;

                document
                    .querySelectorAll('.nav-links a[href^="#"]')
                    .forEach((link) => {

                        link.classList.toggle(
                            "active",
                            link.hash === `#${entry.target.id}`
                        );

                    });

            });

        },
        { rootMargin: "-45% 0px -50% 0px" }
    );

    ["home", "predict", "about"].forEach((id) => {

        const section = document.getElementById(id);

        if (section) {
            sectionObserver.observe(section);
        }

    });

} else {

    document.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("visible");
    });

}


/* ---------- MOBILE NAVIGATION ---------- */

const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

function setMenu(open) {

    navLinks.classList.toggle("open", open);

    navToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    navToggle.setAttribute(
        "aria-label",
        open ? "Close menu" : "Open menu"
    );

}

navToggle.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("open"));

});

navLinks.addEventListener("click", (event) => {

    if (event.target.closest("a")) {
        setMenu(false);
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        setMenu(false);
    }

});

document.addEventListener("click", (event) => {

    if (!event.target.closest(".nav")) {
        setMenu(false);
    }

});


/* ---------- GLASS CARD TILT ---------- */

document.querySelectorAll(".tilt").forEach((card) => {

    card.addEventListener("pointermove", (event) => {

        if (
            event.pointerType !== "mouse" ||
            reducedMotion.matches
        ) return;

        const box = card.getBoundingClientRect();

        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;

        card.style.setProperty(
            "--rx",
            `${(-y * 6).toFixed(2)}deg`
        );

        card.style.setProperty(
            "--ry",
            `${(x * 6).toFixed(2)}deg`
        );

    });

    card.addEventListener("pointerleave", () => {

        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");

    });

});


/* ---------- CAPITAL GAIN / LOSS ---------- */

const hasCapital = () =>
    form.elements.has_capital.value === "yes";


function updateCapital() {

    const open = hasCapital();

    capitalExtra.classList.toggle("open", open);

    capitalExtra.inert = !open;

    ["capital_gain", "capital_loss"].forEach((name) => {

        const input = form.elements[name];

        input.value = open ? "" : "0";

        setFieldError(input, "");

    });

}

form.querySelectorAll('input[name="has_capital"]')
    .forEach((radio) => {

        radio.addEventListener("change", updateCapital);

    });


/* ---------- FORM VALIDATION ---------- */

function setFieldError(input, message) {

    const errorElement = document.getElementById(
        `${input.name}-error`
    );

    if (errorElement) {
        errorElement.textContent = message;
    }

    input.setAttribute(
        "aria-invalid",
        String(Boolean(message))
    );

}


function validateField(input) {

    let message = "";

    const value = input.value.trim();

    if (input.validity.badInput) {

        message = "Enter a whole number.";

    } else if (!value) {

        message = input.tagName === "SELECT"
            ? "Select an option."
            : "Enter a value.";

    } else if (input.type === "number") {

        const number = Number(value);

        if (!Number.isInteger(number)) {

            message = "Enter a whole number.";

        } else if (
            number < Number(input.min) ||
            number > Number(input.max)
        ) {

            message =
                `Enter a number from ${input.min} to ${input.max}.`;

        }

    }

    setFieldError(input, message);

    return !message;

}


function visibleInputs() {

    return [
        ...form.querySelectorAll(
            "select, input[type='number']"
        )
    ].filter((input) => {

        return hasCapital() ||
            !input.closest("#capitalExtra");

    });

}


function validateForm() {

    const invalid = visibleInputs().filter(
        (input) => !validateField(input)
    );

    if (invalid.length) {
        invalid[0].focus();
    }

    return invalid.length === 0;

}


/* ---------- COLLECT FRONTEND DATA ---------- */

function collectFormData() {

    const el = form.elements;

    return {

        age: Number(el.age.value),

        workclass: el.workclass.value,

        fnlwgt: CONFIG.FNLWGT_DEFAULT,

        education: el.education.value,

        marital_status: el.marital_status.value,

        occupation: el.occupation.value,

        sex: el.sex.value,

        capital_gain: hasCapital()
            ? Number(el.capital_gain.value)
            : 0,

        capital_loss: hasCapital()
            ? Number(el.capital_loss.value)
            : 0,

        hours_per_week: Number(el.hours_per_week.value)

    };

}


/* ---------- LOADING STATE ---------- */

function setLoading(loading) {

    isSubmitting = loading;

    fields.disabled = loading;

    form.setAttribute(
        "aria-busy",
        String(loading)
    );

    submitBtn.classList.toggle(
        "is-loading",
        loading
    );

    submitBtn.querySelector(".btn-text").textContent =
        loading ? "Predicting..." : "Predict Income";

    loadingState.hidden = !loading;

}


/* ---------- RESULT AND ERROR UI ---------- */

function hideOutcome() {

    errorState.hidden = true;

    resultSection.hidden = true;

    resultCard.classList.remove("visible");

}


function showResult(label) {

    $("#resultValue").textContent = label;

    $("#resultText").textContent =
        label === ">50K"
            ? "The model places this profile above 50K."
            : "The model places this profile at 50K or below.";

    resultSection.hidden = false;

    void resultCard.offsetWidth;

    resultCard.classList.add("visible");

    scrollToElement(resultSection, "center");

    resultCard.focus({
        preventScroll: true
    });

}


function showError(message) {

    $("#errorMessage").textContent = message;

    errorState.hidden = false;

    scrollToElement(errorState, "center");

    errorState.focus({
        preventScroll: true
    });

}


/* ---------- FORM SUBMISSION ---------- */

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (isSubmitting || !validateForm()) {
        return;
    }

    // Collect all 10 features
    const payload = collectFormData();

    hideOutcome();

    setLoading(true);

    scrollToElement(loadingState, "center");


    try {

        // Send JSON to FastAPI
        const data = await predictIncome(payload);

        // Convert model output 0/1 into income labels
        const label = parsePrediction(data);

        setLoading(false);

        showResult(label);

    } catch (error) {

        setLoading(false);

        if (!(error instanceof PredictionError)) {
            console.error(error);
        }

        showError(
            error instanceof PredictionError
                ? error.message
                : "Something went wrong. Try again."
        );

    }

});


/* ---------- FORM INPUT EVENTS ---------- */

form.addEventListener("input", (event) => {

    hideOutcome();

    if (
        event.target.getAttribute("aria-invalid") === "true"
    ) {
        validateField(event.target);
    }

});


/* ---------- RETRY BUTTON ---------- */

$("#retryBtn").addEventListener("click", () => {

    form.requestSubmit();

});


/* ---------- PREDICT AGAIN BUTTON ---------- */

$("#againBtn").addEventListener("click", () => {

    form.reset();

    updateCapital();

    visibleInputs().forEach((input) => {

        setFieldError(input, "");

    });

    hideOutcome();

    scrollToElement(
        document.getElementById("predict")
    );

    form.elements.age.focus({
        preventScroll: true
    });

});


/* ---------- RESTORE FORM STATE ---------- */

window.addEventListener("pageshow", () => {

    capitalExtra.classList.toggle(
        "open",
        hasCapital()
    );

    capitalExtra.inert = !hasCapital();

});
