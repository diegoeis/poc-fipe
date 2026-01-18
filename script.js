const API_BASE_URL = 'https://fipe.parallelum.com.br/api/v2';

const elements = {
    vehicleType: document.getElementById('vehicleType'),
    brand: document.getElementById('brand'),
    model: document.getElementById('model'),
    year: document.getElementById('year'),
    consultBtn: document.getElementById('consultBtn'),
    loading: document.getElementById('loading'),
    result: document.getElementById('result'),
    error: document.getElementById('error'),
    errorMessage: document.getElementById('errorMessage')
};

const resultElements = {
    brand: document.getElementById('resultBrand'),
    model: document.getElementById('resultModel'),
    year: document.getElementById('resultYear'),
    fuel: document.getElementById('resultFuel'),
    price: document.getElementById('resultPrice'),
    code: document.getElementById('resultCode'),
    reference: document.getElementById('resultReference')
};

let selectedData = {
    vehicleType: '',
    brandId: '',
    modelId: '',
    yearId: ''
};

async function fetchAPI(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error('Erro ao buscar dados da API');
        }
        return await response.json();
    } catch (error) {
        showError('Erro ao comunicar com a API FIPE. Tente novamente mais tarde.');
        throw error;
    }
}

function showLoading() {
    elements.loading.classList.remove('hidden');
    elements.result.classList.add('hidden');
    elements.error.classList.add('hidden');
}

function hideLoading() {
    elements.loading.classList.add('hidden');
}

function showError(message) {
    elements.error.classList.remove('hidden');
    elements.errorMessage.textContent = message;
    elements.result.classList.add('hidden');
    hideLoading();
}

function showResult(data) {
    resultElements.brand.textContent = data.brand;
    resultElements.model.textContent = data.model;
    resultElements.year.textContent = data.modelYear;
    resultElements.fuel.textContent = data.fuelType;
    resultElements.price.textContent = data.price;
    resultElements.code.textContent = data.fipeCode;
    resultElements.reference.textContent = data.referenceMonth;

    elements.result.classList.remove('hidden');
    elements.error.classList.add('hidden');
    hideLoading();
}

function populateSelect(selectElement, options, defaultText) {
    selectElement.innerHTML = `<option value="">${defaultText}</option>`;
    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option.code || option.value;
        optionElement.textContent = option.name;
        selectElement.appendChild(optionElement);
    });
    selectElement.disabled = false;
}

function resetSelect(selectElement, defaultText) {
    selectElement.innerHTML = `<option value="">${defaultText}</option>`;
    selectElement.disabled = true;
}

elements.vehicleType.addEventListener('change', async (e) => {
    const vehicleType = e.target.value;

    if (!vehicleType) {
        resetSelect(elements.brand, 'Selecione o tipo de veículo primeiro');
        resetSelect(elements.model, 'Selecione a marca primeiro');
        resetSelect(elements.year, 'Selecione o modelo primeiro');
        elements.consultBtn.disabled = true;
        return;
    }

    selectedData.vehicleType = vehicleType;
    resetSelect(elements.model, 'Selecione a marca primeiro');
    resetSelect(elements.year, 'Selecione o modelo primeiro');
    elements.consultBtn.disabled = true;

    showLoading();
    try {
        const brands = await fetchAPI(`/${vehicleType}/brands`);
        populateSelect(elements.brand, brands, 'Selecione uma marca');
        hideLoading();
    } catch (error) {
        console.error('Erro ao buscar marcas:', error);
    }
});

elements.brand.addEventListener('change', async (e) => {
    const brandId = e.target.value;

    if (!brandId) {
        resetSelect(elements.model, 'Selecione a marca primeiro');
        resetSelect(elements.year, 'Selecione o modelo primeiro');
        elements.consultBtn.disabled = true;
        return;
    }

    selectedData.brandId = brandId;
    resetSelect(elements.year, 'Selecione o modelo primeiro');
    elements.consultBtn.disabled = true;

    showLoading();
    try {
        const models = await fetchAPI(`/${selectedData.vehicleType}/brands/${brandId}/models`);
        populateSelect(elements.model, models, 'Selecione um modelo');
        hideLoading();
    } catch (error) {
        console.error('Erro ao buscar modelos:', error);
    }
});

elements.model.addEventListener('change', async (e) => {
    const modelId = e.target.value;

    if (!modelId) {
        resetSelect(elements.year, 'Selecione o modelo primeiro');
        elements.consultBtn.disabled = true;
        return;
    }

    selectedData.modelId = modelId;
    elements.consultBtn.disabled = true;

    showLoading();
    try {
        const years = await fetchAPI(`/${selectedData.vehicleType}/brands/${selectedData.brandId}/models/${modelId}/years`);
        populateSelect(elements.year, years, 'Selecione um ano');
        hideLoading();
    } catch (error) {
        console.error('Erro ao buscar anos:', error);
    }
});

elements.year.addEventListener('change', (e) => {
    const yearId = e.target.value;

    if (!yearId) {
        elements.consultBtn.disabled = true;
        return;
    }

    selectedData.yearId = yearId;
    elements.consultBtn.disabled = false;
});

elements.consultBtn.addEventListener('click', async () => {
    if (!selectedData.vehicleType || !selectedData.brandId || !selectedData.modelId || !selectedData.yearId) {
        showError('Por favor, preencha todos os campos antes de consultar.');
        return;
    }

    showLoading();
    try {
        const endpoint = `/${selectedData.vehicleType}/brands/${selectedData.brandId}/models/${selectedData.modelId}/years/${selectedData.yearId}`;
        const data = await fetchAPI(endpoint);
        showResult(data);
    } catch (error) {
        console.error('Erro ao consultar preço:', error);
    }
});
