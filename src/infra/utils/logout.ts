import ManageDataInBrowser from '@/adapters/implementations/manage-data-in-browser';

import historyRedirect from '@/infra/utils/history-redirect';

export default async function Logout() {
  await new ManageDataInBrowser().clearAllData();

  historyRedirect('/logon');
}
