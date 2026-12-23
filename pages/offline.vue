<!--
    http://localhost:3000/offline?application=NGOE%20applications&authority=Healthcare%20Purchasing%20%26%20System%20Performance%20%7C%20Queensland%20Health
    https://www.logicly.com.au/offline?application=NGOE%20applications&authority=Healthcare%20Purchasing%20%26%20System%20Performance%20%7C%20Queensland%20Health
-->
<template>
  <div>
    <Herotext
      iconurl="Data_privacy_principles.svg"
      imgwidth="70px"
      alttext="Illustration of lock box"
      :heading="'Scheduled holiday shutdown for ' + application"
      altrow
    />

    <page-section>
      <div class="text-logiclytextgrey px-0 lg:px-4 xl:px-6">
        <p class="mb-4 text-lg font-light">To keep our systems and your data safe over the Christmas holiday period, this service will be temporarily offline while our team takes a break.</p>
        <ul class="list-disc font-light mb-8 pl-5">
          <li class="mb-2">Offline: 8:00 PM AEDT, Thursday 24 December 2026</li>
          <li class="mb-2">Back Online: 8:00 AM AEDT, Monday 4 January 2027</li>
        </ul>
        <p class="mb-4 text-lg font-bold">Why is the service offline?</p>
        <p v-if="authority" class="mb-4 font-heavy">This shutdown was authorized by {{ authority }}.</p>
        <p class="mb-4 font-light">This is a planned, precautionary shutdown, not the result of a security incident or outage. Taking the service offline while our support and engineering teams are away helps us proactively reduce risk and ensure everything runs smoothly when we return.</p>
        <p class="mb-4 font-light">All your data remains safe and unchanged. We appreciate your patience and wish you a safe and relaxing holiday season!</p>
        <p class="mb-4 font-light">Need assistance? Contact us at <a href="mailto:support@logicly.com.au" class="text-logiclyblue underline">support@logicly.com.au</a></p>
        <p class="mb-4 font-light">Please be aware that support availability may be reduced over the holiday period.</p>
      </div>
    </page-section>
  </div>
</template>

<script>
import xss from "xss";

function sanitizeQueryParam(value) {
  const text = Array.isArray(value) ? value[0] : value;

  if (typeof text !== "string") {
    return "";
  }

  return xss(text, {
    whiteList: {},
    stripIgnoreTag: true,
    stripIgnoreTagBody: ["script", "style"]
  }).trim();
}

export default {
  computed: {
    application() {
      return sanitizeQueryParam(this.$route.query.application) || "the application you tried to access";
    },
    authority() {
      return sanitizeQueryParam(this.$route.query.authority);
    }
  },
  head() {
    return {
      title: "Scheduled Holiday Shutdown: We’re taking a break"
    };
  },
};
</script>

<style>
</style>
