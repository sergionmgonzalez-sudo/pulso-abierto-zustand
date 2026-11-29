import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { fetchCryptoPrices } from '../services/cryptoService';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { CryptoCard } from '../components/CryptoCard';
import { Home } from '../pages/Home';

describe('Pulso Abierto - Pruebas de comportamiento y servicio', () => {
  beforeEach(() => {
    // Limpiamos mocks, localStorage y el estado de favoritos antes de cada prueba
    vi.restoreAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  // D. Servicio: respuesta exitosa y respuesta con ok: false
  describe('Servicio cryptoService', () => {
    it('devuelve los datos tipados cuando response.ok es true', async () => {
      const datosSimulados = {
        bitcoin: { usd: 95000 },
        ethereum: { usd: 3200 },
        solana: { usd: 210 },
      };

      // Simulamos una respuesta exitosa de fetch sin llamar a CoinGecko real
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => datosSimulados,
      } as Response);

      const resultado = await fetchCryptoPrices();
      expect(resultado).toEqual(datosSimulados);
      expect(resultado.bitcoin?.usd).toBe(95000);
    });

    it('lanza un error cuando response.ok es false', async () => {
      // Simulamos una respuesta HTTP con error
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      } as Response);

      await expect(fetchCryptoPrices()).rejects.toThrow('Error HTTP: 500 Internal Server Error');
    });
  });

  // A. Favoritos: marcar y desmarcar con reflejo en la interfaz
  describe('Gestión de favoritos', () => {
    it('permite marcar y desmarcar una criptomoneda reflejando el cambio en la UI', async () => {
      const usuario = userEvent.setup();
      const monedaBitcoin = {
        id: 'bitcoin',
        name: 'Bitcoin',
        ticker: 'BTC',
        icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
        price: 95000,
      };

      render(
        <MemoryRouter>
          <CryptoCard coin={monedaBitcoin} />
        </MemoryRouter>
      );

      // Verificamos estado inicial no marcado
      const botonFavorito = screen.getByRole('button', { name: /agregar bitcoin a favoritos/i });
      expect(botonFavorito).toHaveAttribute('aria-pressed', 'false');

      // Marcamos como favorito y comprobamos el reflejo en la interfaz
      await usuario.click(botonFavorito);
      expect(screen.getByRole('button', { name: /quitar bitcoin de favoritos/i })).toHaveAttribute(
        'aria-pressed',
        'true'
      );

      // Desmarcamos favorito y comprobamos que vuelve a su estado inicial
      await usuario.click(screen.getByRole('button', { name: /quitar bitcoin de favoritos/i }));
      expect(screen.getByRole('button', { name: /agregar bitcoin a favoritos/i })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    });
  });

  // B. Consulta de datos y C. Error y recuperación
  describe('Consulta de datos, error y reintento en Home', () => {
    it('muestra estado de carga y luego los resultados exitosos', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 95000 },
          ethereum: { usd: 3200 },
          solana: { usd: 210 },
        }),
      } as Response);

      render(
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      );

      // Primero debe verse el indicador de carga
      expect(screen.getByRole('status')).toHaveTextContent(/cargando cotizaciones/i);

      // Luego deben renderizarse las criptomonedas recibidas
      await waitFor(() => {
        expect(screen.getByText('Bitcoin')).toBeInTheDocument();
        expect(screen.getByText('Ethereum')).toBeInTheDocument();
        expect(screen.getByText('Solana')).toBeInTheDocument();
      });
    });

    it('muestra un mensaje de error y permite reintentar la consulta', async () => {
      const usuario = userEvent.setup();

      // Primera llamada falla; la segunda devuelve datos válidos al reintentar
      const espiaFetch = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValueOnce({
          ok: false,
          status: 503,
          statusText: 'Service Unavailable',
        } as Response)
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            bitcoin: { usd: 96000 },
            ethereum: { usd: 3300 },
            solana: { usd: 220 },
          }),
        } as Response);

      render(
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      );

      // Verificamos el mensaje de error y el botón de reintento
      const alerta = await screen.findByRole('alert');
      expect(alerta).toHaveTextContent(/no se pudieron cargar las cotizaciones/i);

      const botonReintentar = screen.getByRole('button', { name: /reintentar/i });
      await usuario.click(botonReintentar);

      // Verificamos que se reintenta y se recuperan los datos en pantalla
      await waitFor(() => {
        expect(screen.getByText('Bitcoin')).toBeInTheDocument();
      });
      expect(espiaFetch).toHaveBeenCalledTimes(2);
    });
  });
});