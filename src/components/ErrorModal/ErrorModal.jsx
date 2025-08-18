import React from "react";
import { XCircle } from "lucide-react";

export default function ErrorModal({ message, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm w-full relative flex justify-center flex-col items-center">
        {/* Иконка ошибки */}
        <div className="flex items-center mb-4">
          <XCircle className="text-red-500 w-6 h-6 mr-2" />
          <h2 className="text-lg font-semibold text-red-600">Ошибка</h2>
        </div>

        {/* Текст ошибки */}
        <p className="text-gray-700">{message}</p>

        {/* Кнопка закрытия */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
