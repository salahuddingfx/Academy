import MeadowRiseFooter from './ui/meadow-rise-footer';

export default function Footer({ onOpenDeveloperProfile }) {
  return (
    <div className="w-full mt-12">
      <MeadowRiseFooter
        name="Web Dev Academy"
        brandHref="/"
        heading={'Take the *first step*\nwith Web Dev Academy.'}
        subheading="Confidential, structured web engineering support and 90-class task guidance."
        cta={{ label: 'Contact Support', href: '/contact' }}
        tagline="Join our learning community for weekly coding insights and curriculum updates."
        preset="auto"
        onDeveloperProfile={onOpenDeveloperProfile}
      />
    </div>
  );
}
