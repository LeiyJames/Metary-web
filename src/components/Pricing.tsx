import React, { useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');



  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for testing and small community setups.',
      price: {
        monthly: 0,
        annual: 0
      },
      cta: 'Get Started',
      href: '/signup',
      features: [
        'Up to 1,000 community members',
        'Basic on-chain governance',
        'Single-chain support',
        'Standard API access (10 req/s)',
        'Community Discord support'
      ],
      popular: false,
      delay: 'delay-[100ms]'
    },
    {
      name: 'Pro',
      description: 'For active, growing Web3 projects and teams.',
      price: {
        monthly: 49,
        annual: 39
      },
      cta: 'Start Pro Trial',
      href: '/signup',
      features: [
        'Unlimited community members',
        'Advanced governance portal',
        'Multi-chain bridging (up to 3 chains)',
        'Priority API access (100 req/s)',
        'Dedicated account representative',
        '24/7 Discord & email support'
      ],
      popular: true,
      delay: 'delay-[200ms]'
    },
    {
      name: 'Enterprise',
      description: 'For high-volume networks and enterprise developers.',
      price: {
        monthly: 'Custom',
        annual: 'Custom'
      },
      cta: 'Contact Sales',
      href: '#contact',
      features: [
        'Fully custom chain integrations',
        'Zero-knowledge proof validation',
        'Unlimited API rate limits',
        'Custom SLA & uptime guarantees',
        'Dedicated solution architect',
        'Dedicated 24/7 Slack channel support'
      ],
      popular: false,
      delay: 'delay-[300ms]'
    }
  ];

  return (
    <section id="pricing" className="py-28 px-6 bg-[#F5F5F7] relative border-t border-gray-200/40 z-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl reveal">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/10 bg-black/[0.02] text-[11px] font-medium tracking-wider text-gray-600 uppercase select-none">
            Pricing
          </span>
          <h2 className="text-gray-900 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-6 leading-tight">
            Transparent plans for scaling protocols
          </h2>
          <p className="text-gray-600 text-[15px] sm:text-base mt-4 leading-relaxed max-w-2xl mx-auto">
            Choose the perfect tier to align your community and infrastructure requirements.
          </p>

          {/* Toggle Billing Period */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-[14px] font-medium transition-colors duration-200 ${billingPeriod === 'monthly' ? 'text-gray-900' : 'text-gray-400'}`}>
              Billed Monthly
            </span>
            <button 
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-12 h-6 bg-gray-200 rounded-full focus:outline-none transition-colors duration-200"
              aria-label="Toggle billing period"
            >
              <div 
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ease-out ${
                  billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-[14px] font-medium transition-colors duration-200 ${billingPeriod === 'annual' ? 'text-gray-900' : 'text-gray-400'}`}>
                Billed Annually
              </span>
              <span className="bg-[#111111] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-6xl">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative bg-white border rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] reveal ${plan.delay} ${
                plan.popular ? 'border-[#111111] ring-1 ring-[#111111]' : 'border-gray-200/60'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-[#111111] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div>
                {/* Plan Header */}
                <h3 className="text-gray-900 text-[20px] font-semibold">{plan.name}</h3>
                <p className="text-gray-500 text-[13px] mt-2 leading-relaxed min-h-[40px]">{plan.description}</p>
                
                {/* Plan Price */}
                <div className="mt-6 flex items-baseline select-none">
                  {typeof plan.price[billingPeriod] === 'number' ? (
                    <>
                      <span className="text-gray-900 text-4xl sm:text-5xl font-bold tracking-tight">
                        ${plan.price[billingPeriod]}
                      </span>
                      <span className="text-gray-500 text-[14px] font-medium ml-2">/ month</span>
                    </>
                  ) : (
                    <span className="text-gray-900 text-4xl font-bold tracking-tight">
                      {plan.price[billingPeriod]}
                    </span>
                  )}
                </div>
                
                <hr className="border-gray-100 my-6" />

                {/* Plan Features */}
                <ul className="flex flex-col gap-3.5">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-700 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-gray-600 text-[13.5px] leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <a 
                  href={plan.href}
                  className={`block w-full text-center py-3 rounded-xl text-[13px] font-medium transition-all duration-200 active:scale-[0.98] ${
                    plan.popular 
                      ? 'bg-[#111111] hover:bg-[#222222] text-white shadow-md' 
                      : 'bg-white hover:bg-gray-50 text-gray-900 border border-gray-200'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
