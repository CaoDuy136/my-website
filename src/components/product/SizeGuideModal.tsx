"use client";

import { Modal } from "@/components/ui/Modal";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  categoryLabel?: string;
}

const SIZE_ROWS = [
  {
    size: "S",
    height: "1m55 – 1m64",
    weight: "48 – 56 kg",
    chest: "98 – 102 cm",
    length: "67 cm",
  },
  {
    size: "M",
    height: "1m65 – 1m72",
    weight: "57 – 65 kg",
    chest: "104 – 108 cm",
    length: "70 cm",
  },
  {
    size: "L",
    height: "1m72 – 1m78",
    weight: "66 – 75 kg",
    chest: "110 – 114 cm",
    length: "72 cm",
  },
  {
    size: "XL",
    height: "1m78 – 1m85",
    weight: "76 – 86 kg",
    chest: "116 – 120 cm",
    length: "74 cm",
  },
];

export function SizeGuideModal({
  open,
  onClose,
  categoryLabel,
}: SizeGuideModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Bảng hướng dẫn chọn size Aogiaitri.vn"
      subtitle={
        categoryLabel
          ? `Tham khảo theo chiều cao và cân nặng cho dòng ${categoryLabel}.`
          : "Tham khảo theo chiều cao và cân nặng tiêu chuẩn Aogiaitri.vn."
      }
    >
      <div className="space-y-4">
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[460px] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Size</th>
                <th className="px-4 py-3 font-semibold">Chiều cao</th>
                <th className="px-4 py-3 font-semibold">Cân nặng</th>
                <th className="px-4 py-3 font-semibold">Vòng ngực áo</th>
                <th className="px-4 py-3 font-semibold">Dài áo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-charcoal">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size} className="hover:bg-ivory/70">
                  <td className="px-4 py-3 font-bold text-olive">{row.size}</td>
                  <td className="px-4 py-3">{row.height}</td>
                  <td className="px-4 py-3">{row.weight}</td>
                  <td className="px-4 py-3 text-zinc-600">{row.chest}</td>
                  <td className="px-4 py-3 text-zinc-600">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-olive/20 bg-olive-light p-4 text-xs leading-relaxed text-zinc-700">
          <p className="font-semibold text-charcoal">Mẹo chọn size chuẩn:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            <li>
              Nếu số đo nằm giữa hai size và bạn thích mặc thoải mái/oversize,
              nên ưu tiên chọn tăng 1 size.
            </li>
            <li>
              Với áo thun 250GSM và Hoodie 400GSM form rộng, nên giữ đúng size
              theo bảng để vai áo rơi tự nhiên.
            </li>
            <li>
              Aogiaitri.vn hỗ trợ đổi size miễn phí trong 30 ngày nếu mặc chưa vừa ý.
            </li>
          </ul>
        </div>
      </div>
    </Modal>
  );
}
