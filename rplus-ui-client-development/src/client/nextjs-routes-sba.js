export default [
  {
    name: 'rplus-sba-benefits',
    pattern: '/gms/sba/sbaBenefits',
    protected: true,
    importPath: '@ecuf/rplus-ui-client/src/client/sba/sbaBenefits/components/Home-nextjs.jsx',
    siteDataConsumerName: 'rplusSBABenefitsPage'
  },
  {
    name: 'rplus-sba-quarterlyMembershipStatement',
    pattern: '/gms/sba/qsr',
    protected: true,
    importPath: '@ecuf/rplus-ui-client/src/client/sba/qsr/components/Home-nextjs.jsx',
    siteDataConsumerName: 'rplusSBAQuarterlyMembershipStatementPage'
  }
];
