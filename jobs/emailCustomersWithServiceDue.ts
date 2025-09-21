import { EmailCustomersWithServiceDue, models } from "@teamkeel/sdk";
import { addYears, subYears } from "date-fns";

// To learn more about jobs, visit https://docs.keel.so/jobs
export default EmailCustomersWithServiceDue(async (ctx) => {
  // TODO: Implement job logic her
  const records = await models.serviceRecord.findMany({
    where: {
      createdAt: {
        before: subYears(new Date(), 1),
      },
    },
  });

  for (const record of records) {
    const vehicleId = record.vehicleId;

    await models.vehicle
      .findOne({
        id: vehicleId,
      })
      .then(async (vehicle) => {
        if (vehicle) {
          const customerId = vehicle.ownerId;
          await models.customer
            .findOne({
              id: customerId,
            })
            .then(async (customer) => {
              if (customer && customer.email) {
                // Send email to customer.email about the service due
                console.log(
                  `Sending email to ${
                    customer.email
                  } about service due on ${addYears(
                    record.createdAt,
                    1
                  ).toISOString()}`
                );

                // TODO: Here you would integrate with an email service provider
                // TODO: Mark the service record as notified
              }
            });
        }
      });
  }
});
