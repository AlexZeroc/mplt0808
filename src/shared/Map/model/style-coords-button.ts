export const STYLE_COORDS_BTN: string = `
 .leaflet-draw-actions a[title="Cancel drawing"] {
        display: none !important;
      }

      .leaflet-draw-draw-rectangle {
        font-size: 0 !important;
        background-image: none !important;
        background-color: #e6f0fa !important;
        border-radius: 4px !important;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;
        transition: background-color 0.2s ease, transform 0.2s ease !important;
        width: 30px !important;
        height: 30px !important;
        margin: 4px !important;
        padding: env(safe-area-inset-top, 0) env(safe-area-inset-right, 0) env(safe-area-inset-bottom, 0) env(safe-area-inset-left, 0) !important;

        &:hover,
        &:active {
          background-color: #d1e3f6 !important;
          transform: scale(1.05) !important;
        }

        &::before {
          content: '📍';
          font-size: 20px;
          color: #2b6cb0 !important;
          display: block;
          text-align: center;
          line-height: 30px;
        }

        @media (max-width: 768px) {
          width: 28px !important;
          height: 28px !important;

          &::before {
            font-size: 18px;
            line-height: 28px;
          }
        }

        @media (max-width: 576px) {
          width: 24px !important;
          height: 24px !important;
          margin: 2px !important;

          &::before {
            font-size: 16px;
            line-height: 24px;
          }
        }
      }

      .leaflet-draw-tooltip {
        display: none !important;
      }
`;

export {};
