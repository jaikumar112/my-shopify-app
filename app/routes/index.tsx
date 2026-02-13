import { json, type LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import {
  Page,
  Card,
  Layout,
  Text,
  Button,
} from "@shopify/polaris";

export const loader: LoaderFunction = async ({ request }) => {
  return json({
    greeting: "Welcome to Your Shopify App!",
  });
};

export default function Index() {
  const { greeting } = useLoaderData<typeof loader>();

  return (
    <Page title="Dashboard">
      <Layout>
        <Layout.Section>
          <Card>
            <Text variant="headingMd" as="h2">
              {greeting}
            </Text>
            <Text as="p">
              This is your Shopify app built with Remix and Polaris.
            </Text>
            <Button
              primary
              onClick={() => alert("Button clicked!")}
            >
              Get Started
            </Button>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
