import { AlertCircle, Clock, CreditCard, RefreshCw } from "lucide-react";
import { Coach } from "@/data/coaches";

interface PolicyTabProps {
  coach: Coach;
}

export default function PolicyTab({ coach }: PolicyTabProps) {
  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Cancellation Policy</h2>
        </div>
        <div className="border-l-2 border-golf-gold/40 pl-6 max-w-xl">
          <p className="text-sm text-gray-600 leading-loose">{coach.cancellationPolicy}</p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Booking Process</h2>
        </div>
        <ul className="space-y-5 max-w-lg">
          {[
            {
              icon: Clock,
              title: "予約確定",
              body: "リクエスト送信後、プロからの承認をもって正式確定となります。通常48時間以内にご連絡します。",
            },
            {
              icon: RefreshCw,
              title: "日程変更",
              body: "キャンセル料が発生しない期間内であれば、日程変更のご要望に柔軟に対応します。",
            },
            {
              icon: AlertCircle,
              title: "悪天候・中止",
              body: "プロの判断でセッションを中止する場合は、全額返金または同等の代替日程を提供します。",
            },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <div className="h-8 w-8 border border-golf-gold/20 flex items-center justify-center shrink-0">
                <Icon className="h-3.5 w-3.5 text-golf-gold" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm mb-1">{title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-5">
          <span className="gold-rule" />
          <h2 className="overline">Payment</h2>
        </div>
        <div className="flex gap-4 max-w-lg">
          <div className="h-8 w-8 border border-golf-gold/20 flex items-center justify-center shrink-0">
            <CreditCard className="h-3.5 w-3.5 text-golf-gold" />
          </div>
          <div>
            <p className="text-sm text-gray-600 leading-relaxed">
              クレジットカード（Visa / Mastercard / American Express）にてオンライン決済。
              予約確定時に全額を決済します。
            </p>
            <p className="text-xs text-gray-300 mt-2">
              ※ 銀行振込・法人請求書払いをご希望の場合はお問い合わせください。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
