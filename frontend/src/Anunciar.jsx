/**
 * Módulo de Anúncio e Cadastro de Imóveis
 * @author F. Silva <fsilvasmbg@gmail.com>
 */
import React, { useEffect, useState } from "react";
import api, { getApiErrorMessage } from "./api.js";
import {
  Building2,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  Send,
} from "lucide-react";

// Skeleton de loading do botão de submit, com 3 barras animadas
function SubmitSkeleton() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="block w-1.5 h-4 bg-white/70 rounded-full animate-pulse" style={{ animationDelay: "0ms" }} />
      <span className="block w-1.5 h-4 bg-white/70 rounded-full animate-pulse" style={{ animationDelay: "150ms" }} />
      <span className="block w-1.5 h-4 bg-white/70 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
    </span>
  );
}

const PROPERTY_TYPES = [
  { value: "Casa", label: "Casa" },
  { value: "Apartamento", label: "Apartamento" },
  { value: "Cobertura", label: "Cobertura" },
  { value: "Terreno", label: "Terreno" },
];

const PURPOSES = [
  { value: "comprar", label: "Comprar" },
  { value: "alugar", label: "Alugar" },
  { value: "lancamento", label: "Lançamento" },
];

const STATES = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
  "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
  "SP", "SE", "TO",
];

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80";

const REQUIRED_FIELDS = [
  { name: "title", label: "Título do anúncio" },
  { name: "description", label: "Descrição" },
  { name: "property_type", label: "Tipo de imóvel" },
  { name: "purpose", label: "Finalidade" },
  { name: "price", label: "Preço" },
  { name: "location", label: "Endereço / Localização" },
  { name: "city", label: "Cidade" },
  { name: "state", label: "UF" },
];

function Field({ label, required = false, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500";

function Anunciar({ onBack, onCreated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    property_type: "Casa",
    purpose: "comprar",
    price: "",
    location: "",
    neighborhood: "",
    city: "",
    state: "SP",
    bedrooms: "",
    bathrooms: "",
    area_sqm: "",
    image_url: "",
    featured: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const clearFile = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const validateForm = () => {
    const errors = {};
    REQUIRED_FIELDS.forEach(({ name, label }) => {
      const value = form[name];
      const isEmpty =
        value === undefined ||
        value === null ||
        (typeof value === "string" && value.trim() === "");
      if (isEmpty) {
        errors[name] = `O campo "${label}" é obrigatório.`;
      }
    });

    if (!errors.price) {
      const priceNumber = parseFloat(form.price);
      if (Number.isNaN(priceNumber) || priceNumber <= 0) {
        errors.price = "Informe um preço válido maior que zero.";
      }
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const errors = validateForm();
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Preencha todos os campos obrigatórios antes de publicar.");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = form.image_url.trim();

      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);
        const uploadResponse = await api.post("/uploads/image", formData, {
          timeout: 120000,
        });
        imageUrl = uploadResponse.data.url;
      }

      const payload = {
        ...form,
        price: parseFloat(form.price),
        bedrooms: parseInt(form.bedrooms, 10) || 0,
        bathrooms: parseInt(form.bathrooms, 10) || 0,
        area_sqm: parseInt(form.area_sqm, 10) || 0,
        image_url: imageUrl || DEFAULT_IMAGE,
      };

      await api.post("/properties", payload);
      setSuccess("Imóvel cadastrado com sucesso!");
      onCreated();
      setTimeout(onBack, 1500);
    } catch (err) {
      console.error("Erro ao cadastrar imóvel:", err);
      setError(
        getApiErrorMessage(
          err,
          "Não foi possível cadastrar o imóvel. Verifique se você está logado e tente novamente."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner de topo */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-100 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar para a home
          </button>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/15 rounded-xl p-3">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold">Anuncie seu imóvel</h1>
          </div>
          <p className="text-blue-100">
            Preencha os dados abaixo e publique seu anúncio gratuitamente.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Feedback */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8"
        >
          {/* Dados principais */}
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Informações do anúncio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="md:col-span-2">
              <Field label="Título do anúncio" required>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Casa Moderna com Piscina"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="Descrição" required>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Descreva os detalhes do imóvel..."
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Tipo de imóvel" required>
              <select
                name="property_type"
                value={form.property_type}
                onChange={handleChange}
                className={inputClass}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Finalidade" required>
              <select
                name="purpose"
                value={form.purpose}
                onChange={handleChange}
                className={inputClass}
              >
                {PURPOSES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Preço (R$)" required>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="Ex: 680000"
                className={inputClass}
              />
            </Field>

            <Field label="Área (m²)">
              <input
                type="number"
                name="area_sqm"
                value={form.area_sqm}
                onChange={handleChange}
                min="0"
                placeholder="Ex: 120"
                className={inputClass}
              />
            </Field>

            <Field label="Quartos">
              <input
                type="number"
                name="bedrooms"
                value={form.bedrooms}
                onChange={handleChange}
                min="0"
                placeholder="Ex: 3"
                className={inputClass}
              />
            </Field>

            <Field label="Banheiros">
              <input
                type="number"
                name="bathrooms"
                value={form.bathrooms}
                onChange={handleChange}
                min="0"
                placeholder="Ex: 2"
                className={inputClass}
              />
            </Field>
          </div>

          {/* Localização */}
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Localização
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="md:col-span-2">
              <Field label="Endereço / Localização" required>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Av. Paulista, 1000 - Jardim Paulista"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Bairro">
              <input
                type="text"
                name="neighborhood"
                value={form.neighborhood}
                onChange={handleChange}
                placeholder="Ex: Moema"
                className={inputClass}
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Cidade" required>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  placeholder="Ex: São Paulo"
                  className={inputClass}
                />
              </Field>

              <Field label="UF" required>
                <select
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          {/* Imagem e destaque */}
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Imagem e destaque
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Field label="Foto do imóvel (envie um arquivo)">
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileChange}
                className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {imagePreview && (
                <div className="mt-3 relative w-full h-40 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={imagePreview}
                    alt="Pré-visualização da foto"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearFile}
                    className="absolute top-2 right-2 bg-white/90 text-gray-700 text-xs font-medium px-2 py-1 rounded-md hover:bg-white"
                  >
                    Remover
                  </button>
                </div>
              )}
            </Field>

            <Field label="Ou informe a URL da imagem">
              <div className="relative">
                <ImageIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  name="image_url"
                  value={form.image_url}
                  onChange={handleChange}
                  placeholder="https://... (opcional)"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                Marcar como imóvel em destaque
              </label>
            </div>
          </div>

          {/* Ações */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={loading}
              className={`relative flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed ${
                loading
                  ? "opacity-90 bg-blue-500"
                  : "hover:bg-blue-700"
              }`}
            >
              {loading ? (
                <>
                  <SubmitSkeleton />
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Enviando...
                  </span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Publicar anúncio
                </>
              )}
              {loading && (
                <span
                  className="absolute left-0 bottom-0 h-1 bg-white/80 rounded-b-lg animate-pulse"
                  style={{
                    width: "100%",
                    animation: "indeterminate 1.4s ease-in-out infinite",
                  }}
                />
              )}
            </button>
            <button
              type="button"
              onClick={onBack}
              disabled={loading}
              className="px-6 py-3 rounded-lg font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Anunciar;
