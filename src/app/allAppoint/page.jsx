import { Tabs } from "@heroui/react";
import Profile from "../my-Profile/page";
import AppoinmentInfo from "./Tabs/page";

export const AllAppointpage = () => {
  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12 px-3 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-8 sm:mb-12 max-w-2xl mx-auto px-1">
          <div className="border-b border-gray-200 pb-4 sm:pb-5">
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
              Appointment Details & My Profile
            </h1>

            <p className="text-gray-500 text-sm sm:text-base mt-2 max-w-md mx-auto">
              Manage your personal information and upcoming schedules seamlessly.
            </p>
          </div>
        </div>

        <div className="w-full">

          <Tabs className="w-full">


            <Tabs.ListContainer className="w-full sm:w-fit mx-auto sm:mx-0 mb-5 sm:mb-6 overflow-x-auto">
              <Tabs.List
                aria-label="Options"
                className="flex-nowrap gap-1.5 sm:gap-2 w-full sm:w-auto"
              >
                <Tabs.Tab
                  id="overview"
                  className="flex-1 sm:flex-initial px-3 sm:px-5 py-2 text-sm sm:text-base whitespace-nowrap text-center"
                >
                  My Booking
                  <Tabs.Indicator />
                </Tabs.Tab>

                <Tabs.Tab
                  id="analytics"
                  className="flex-1 sm:flex-initial px-3 sm:px-5 py-2 text-sm sm:text-base whitespace-nowrap text-center"
                >
                  <Tabs.Separator />
                  My Profile
                  <Tabs.Indicator />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>


            <Tabs.Panel className="w-full" id="overview">
              <AppoinmentInfo />
            </Tabs.Panel>

            <Tabs.Panel className="w-full" id="analytics">
              <div className="w-full rounded-2xl bg-white p-3 sm:p-6 shadow-sm">
                <Profile />
              </div>
            </Tabs.Panel>

          </Tabs>

        </div>

      </div>

    </main>
  );
};

export default AllAppointpage;